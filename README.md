# Shipmaster

O **Shipmaster** é um gerenciador de encomendas para administração de condomínios que visa simplicidade e robustez. Por se tratar de um programa *open-source*, a integração a recursos de servidores e armazenamento de dados é feita através de **modularidade baseada em funcionalidades**: a função só é habilitada se o ambiente contiver as variáveis necessárias.

---

## 📋 Motivação e Problemática

O projeto foi motivado pelas falhas encontradas no uso de cadernos e fichas físicas:

* **Volume físico:** Acúmulo de papel e necessidade de espaço para arquivamento.
* **Risco de perda:** Se o caderno sumir, os dados são perdidos permanentemente.
* **Registros limitados:** Dependência de assinaturas ou métodos invasivos (digitais).
* **Busca ineficiente:** Quanto mais antigo, mais díficil de achar o registro.
* **Ilegibilidade:** Falta de garantia de que os dados estão completos ou legíveis.
* **Limitação de serviço:** O morador não recebe informações além do registro básico.

## ✨ Soluções e Serviços

O Shipmaster resolve esses tópicos com as seguintes implementações:

1.  **Armazenamento Digital:** Registros 100% digitais.
2.  **Nuvem:** Suporte para armazenamento em servidores remotos.
3.  **QR Code:** Recebimento prático via QR Code ou código simples.
4.  **Busca Otimizada:** Ferramenta de busca digital rápida.
5.  **Interface Adaptável:** Software com ajuste de fonte e contraste, todo mundo pode ver.
6.  **Dados Obrigatórios:** Exigência de campos como recebedor, data e hora.
7.  **Notificações:** Alertas automáticos ao morador com detalhes da encomenda.

---

## ⚙️ Funcionalidades e Configuração

O software é flexível e pode ser expandido para diversos caminhos da gestão condominial.

* **Desbloqueio de Recursos:** Depende do contrato direto do cliente com serviços de dados/servidor.
* **Segurança Local:** As variáveis de ambiente (`.env`) são geridas localmente.
* **Privacidade:** **Não é aconselhado o compartilhamento das chaves** contidas no arquivo `.env`.

---

## 📢 Observações Legais

> **PROJETO ACADÊMICO:** Ferramenta focada na redução de custos e elevação da qualidade de infraestrutura. Trabalho realizado por estudantes de Engenharia de Software, sem fins lucrativos e sem empresa associada.

> **ISENÇÃO DE RESPONSABILIDADE:** Não nos responsabilizamos por vulnerabilidades ou quebras do sistema, embora trabalhemos ativamente em sua resolução.
