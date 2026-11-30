"""Testes de telefone, email e endereço: identificação do registro e do dono.

Usam um banco SQLite temporário (não tocam em instance/app.db).
"""
import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

import database
import models
import servicos


@pytest.fixture
def banco(tmp_path, monkeypatch):
    engine = create_engine(
        f"sqlite:///{(tmp_path / 'teste.db').as_posix()}",
        connect_args={"check_same_thread": False},
    )
    database.Base.metadata.create_all(bind=engine)
    Sessao = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    monkeypatch.setattr(servicos, "SessionLocal", Sessao)

    s = Sessao()
    ana = models.Aluno(nome="Ana", email="ana@x.com")
    bruno = models.Aluno(nome="Bruno", email="bruno@x.com")
    maria = models.Professor(nome="Maria", email="maria@x.com")
    s.add_all([ana, bruno, maria])
    s.commit()
    ids = {"ana": ana.id, "bruno": bruno.id, "maria": maria.id}
    s.close()
    yield ids
    engine.dispose()


@pytest.fixture
def admin(client):
    with client.session_transaction() as sessao:
        sessao["usuario"] = "Administrador"
        sessao["tipo"] = "admin"
    return client


# ---------- criação ----------

def test_telefone_exige_dono(banco):
    with pytest.raises(ValueError, match="pertence"):
        servicos.cadastrar_telefone({"numero_pessoal": "51999990001"})


def test_telefone_dono_inexistente(banco):
    with pytest.raises(ValueError, match="Aluno não encontrado"):
        servicos.cadastrar_telefone({"numero_pessoal": "51999990001", "id_aluno": 999})


def test_telefone_dois_donos(banco):
    with pytest.raises(ValueError, match="apenas um dono"):
        servicos.cadastrar_telefone({
            "numero_pessoal": "51999990001",
            "id_aluno": banco["ana"], "id_professor": banco["maria"],
        })


def test_telefone_invalido(banco):
    with pytest.raises(ValueError, match="Telefone pessoal inválido"):
        servicos.cadastrar_telefone({"numero_pessoal": "123", "id_aluno": banco["ana"]})


def test_telefone_cria_e_mostra_dono(banco):
    t = servicos.cadastrar_telefone({"numero_pessoal": "(51) 99999-0001", "id_aluno": banco["ana"]})
    assert t["numero_pessoal"] == "51999990001"
    assert t["dono"] == "Aluno: Ana"


def test_email_sem_profissional(banco):
    e = servicos.cadastrar_email({"email_pessoal": "a@x.com", "id_professor": banco["maria"]})
    assert e["email_profissional"] == ""
    assert e["dono"] == "Professor: Maria"


def test_endereco_estado_invalido(banco):
    with pytest.raises(ValueError, match="2 letras"):
        servicos.cadastrar_endereco({
            "rua": "Rua A", "cidade": "POA", "estado": "Rio Grande", "id_aluno": banco["ana"],
        })


def test_endereco_cep_invalido(banco):
    with pytest.raises(ValueError, match="CEP"):
        servicos.cadastrar_endereco({
            "rua": "Rua A", "cidade": "POA", "estado": "rs", "cep": "123", "id_aluno": banco["ana"],
        })


# ---------- edição ----------

def _dois_telefones(banco):
    t1 = servicos.cadastrar_telefone({"numero_pessoal": "51999990001", "id_aluno": banco["ana"]})
    t2 = servicos.cadastrar_telefone({"numero_pessoal": "51999990002", "id_aluno": banco["ana"]})
    t3 = servicos.cadastrar_telefone({"numero_pessoal": "51999990003", "id_aluno": banco["bruno"]})
    return t1, t2, t3


def test_editar_registro_correto_sem_afetar_outros(banco):
    t1, t2, t3 = _dois_telefones(banco)

    servicos.atualizar_telefone(t2["id_telefone"], {"numero_pessoal": "51988887777"})

    lista = {t["id_telefone"]: t for t in servicos.listar_telefones()}
    assert len(lista) == 3                                   # não duplicou
    assert lista[t2["id_telefone"]]["numero_pessoal"] == "51988887777"
    assert lista[t1["id_telefone"]]["numero_pessoal"] == "51999990001"
    assert lista[t3["id_telefone"]]["numero_pessoal"] == "51999990003"


def test_editar_nao_troca_dono(banco):
    t1, _, _ = _dois_telefones(banco)
    with pytest.raises(ValueError, match="pertence a outra pessoa"):
        servicos.atualizar_telefone(t1["id_telefone"], {"id_aluno": banco["bruno"]})
    assert servicos.listar_telefones()[0]["id_aluno"] == banco["ana"]


def test_editar_aceita_dono_igual_ao_atual(banco):
    t1, _, _ = _dois_telefones(banco)
    r = servicos.atualizar_telefone(
        t1["id_telefone"], {"id_aluno": banco["ana"], "numero_profissional": "5133334444"}
    )
    assert r["numero_profissional"] == "5133334444"


def test_editar_inexistente(banco):
    assert servicos.atualizar_telefone(999, {"numero_pessoal": "51999990001"}) is None


def test_editar_dados_invalidos_nao_altera(banco):
    t1, _, _ = _dois_telefones(banco)
    with pytest.raises(ValueError):
        servicos.atualizar_telefone(t1["id_telefone"], {"numero_pessoal": "abc"})
    assert servicos.listar_telefones()[0]["numero_pessoal"] == "51999990001"


def test_editar_ignora_campos_fora_da_lista(banco):
    t1, _, _ = _dois_telefones(banco)
    servicos.atualizar_telefone(t1["id_telefone"], {"id_telefone": 50, "numero_pessoal": "51999990009"})
    assert servicos.listar_telefones()[0]["id_telefone"] == t1["id_telefone"]


def test_editar_email_e_endereco(banco):
    e = servicos.cadastrar_email({"email_pessoal": "a@x.com", "id_aluno": banco["ana"]})
    servicos.atualizar_email(e["id_email"], {"email_profissional": "a@empresa.com"})
    assert servicos.listar_emails()[0]["email_profissional"] == "a@empresa.com"

    d = servicos.cadastrar_endereco({
        "rua": "Rua A", "cidade": "POA", "estado": "rs", "id_professor": banco["maria"],
    })
    servicos.atualizar_endereco(d["id_endereco"], {"cidade": "Canoas"})
    lista = servicos.listar_enderecos()
    assert len(lista) == 1 and lista[0]["cidade"] == "Canoas" and lista[0]["estado"] == "RS"


# ---------- API (HTTP) ----------

def test_api_put_dados_invalidos_retorna_400_e_mensagem(banco, admin):
    t = servicos.cadastrar_telefone({"numero_pessoal": "51999990001", "id_aluno": banco["ana"]})
    r = admin.put(f"/api/telefones/{t['id_telefone']}", json={"numero_pessoal": "1"})
    assert r.status_code == 400
    assert "Telefone pessoal inválido" in r.get_json()["erro"]


def test_api_put_inexistente_404(banco, admin):
    r = admin.put("/api/telefones/999", json={"numero_pessoal": "51999990001"})
    assert r.status_code == 404


def test_api_put_trocar_dono_400(banco, admin):
    t = servicos.cadastrar_telefone({"numero_pessoal": "51999990001", "id_aluno": banco["ana"]})
    r = admin.put(f"/api/telefones/{t['id_telefone']}", json={"id_aluno": banco["bruno"]})
    assert r.status_code == 400


def test_api_post_e_listagem_mostram_dono(banco, admin):
    r = admin.post("/api/emails", json={"email_pessoal": "b@x.com", "id_aluno": banco["bruno"]})
    assert r.status_code == 201
    assert admin.get("/api/emails").get_json()[0]["dono"] == "Aluno: Bruno"


def test_api_put_nota_invalida_nao_e_500(banco, admin):
    r = admin.put("/api/notas/1", json={"nota": "abc"})
    assert r.status_code == 400
