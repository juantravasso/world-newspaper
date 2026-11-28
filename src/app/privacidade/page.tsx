import type {
  Metadata,
} from "next";

import {
  LegalDocument,
} from "@/components/LegalDocument/LegalDocument";

import {
  getContactEmail,
} from "@/server/site/site-contact";

export const metadata:
  Metadata = {
  title:
    "Política de privacidade",

  description:
    "Quais dados o Paralelo trata, onde ficam e como entrar em contato.",
};

export default function PrivacyPage() {
  const contactEmail =
    getContactEmail();

  return (
    <LegalDocument
      title="Política de privacidade"
      updatedAtLabel="28/11/2026"
      intro="O Paralelo é uma versão beta e gratuita, sem cadastro de leitores. Esta página descreve, de forma direta, quais dados são tratados quando você usa o site."
      sections={[
        {
          title:
            "Dados que ficam no seu navegador",

          body: (
            <>
              <p>
                Notícias salvas, histórico de
                leitura e preferências de país e
                categoria (“Minha seleção”) ficam
                guardados apenas no armazenamento
                local do seu navegador. Não
                criamos conta nem perfil seu no
                servidor.
              </p>

              <p>
                Para montar recomendações, o site
                envia ao servidor só os
                identificadores das notícias e as
                preferências escolhidas. Esses
                dados são usados para responder à
                requisição e não são gravados.
                Para apagá-los, limpe os dados do
                site no seu navegador.
              </p>
            </>
          ),
        },

        {
          title:
            "Dados técnicos de acesso",

          body: (
            <p>
              Como qualquer site, o servidor
              recebe seu endereço IP e dados do
              navegador a cada acesso. A
              hospedagem (Vercel) registra esses
              dados em logs técnicos de operação e
              segurança. O Paralelo usa o IP, por
              poucos minutos e apenas em memória,
              para limitar excesso de requisições.
            </p>
          ),
        },

        {
          title:
            "Estatísticas de uso",

          body: (
            <p>
              Para saber quais páginas são mais
              acessadas, usamos o Vercel Web
              Analytics. Ele não usa cookies de
              terceiros: identifica a visita por
              um código gerado a partir da
              requisição, que é descartado em 24
              horas, e os relatórios são
              agregados.
            </p>
          ),
        },

        {
          title:
            "Cookies",

          body: (
            <p>
              O site não usa cookies de
              publicidade nem de rastreamento para
              leitores. O único cookie é o de
              sessão do painel administrativo,
              restrito à equipe.
            </p>
          ),
        },

        {
          title:
            "Conteúdo carregado de terceiros",

          body: (
            <p>
              Imagens das notícias são carregadas
              diretamente dos servidores dos
              veículos de origem ou do banco de
              imagens Pexels. Ao exibir essas
              imagens, esses serviços recebem o
              seu IP, conforme as políticas de
              privacidade deles. Ao clicar em
              “ler na fonte original”, você passa
              a estar sujeito à política do
              veículo.
            </p>
          ),
        },

        {
          title:
            "Seus direitos (LGPD)",

          body: (
            <p>
              Você pode pedir informações sobre o
              tratamento dos seus dados, correção
              ou exclusão, nos termos da Lei
              13.709/2018.{" "}
              {contactEmail ? (
                <>
                  Escreva para{" "}
                  <a
                    href={`mailto:${contactEmail}`}
                  >
                    {contactEmail}
                  </a>
                  .
                </>
              ) : null}
            </p>
          ),
        },
      ]}
    />
  );
}
