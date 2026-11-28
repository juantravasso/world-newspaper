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
    "Termos de uso",

  description:
    "Como o Paralelo funciona, de quem é o conteúdo e quais são os limites do serviço.",
};

export default function TermsPage() {
  const contactEmail =
    getContactEmail();

  return (
    <LegalDocument
      title="Termos de uso"
      updatedAtLabel="28/11/2026"
      intro="O Paralelo reúne manchetes publicadas por veículos de diferentes países e direciona você para a matéria original. Ao usar o site, você concorda com os termos abaixo."
      sections={[
        {
          title:
            "O que o Paralelo é",

          body: (
            <p>
              Um agregador gratuito, em versão
              beta. Exibimos manchete, trecho
              curto e link de notícias
              disponibilizadas publicamente pelos
              próprios veículos (feeds RSS e
              páginas iniciais). O texto completo
              está sempre no site de origem.
            </p>
          ),
        },

        {
          title:
            "De quem é o conteúdo",

          body: (
            <p>
              Manchetes, trechos e imagens
              pertencem aos respectivos veículos,
              identificados em cada notícia. O
              Paralelo não reivindica autoria
              sobre esse conteúdo. Veículos que
              não desejem aparecer podem pedir a
              remoção
              {contactEmail ? (
                <>
                  {" "}
                  por{" "}
                  <a
                    href={`mailto:${contactEmail}`}
                  >
                    {contactEmail}
                  </a>
                </>
              ) : null}
              .
            </p>
          ),
        },

        {
          title:
            "Imagens ilustrativas e uso de IA",

          body: (
            <p>
              Quando a notícia não traz imagem,
              mostramos uma foto ilustrativa do
              banco Pexels, escolhida com ajuda de
              inteligência artificial a partir do
              tema da manchete. Essa imagem não
              retrata o fato noticiado.
            </p>
          ),
        },

        {
          title:
            "Limites do serviço",

          body: (
            <ul>
              <li>
                Não verificamos nem editamos o
                conteúdo dos veículos; a
                responsabilidade pela informação
                é de quem a publicou.
              </li>

              <li>
                A seleção e o agrupamento são
                automáticos e podem conter erros
                de categoria ou de agrupamento.
              </li>

              <li>
                O serviço pode mudar, ficar fora
                do ar ou ser encerrado durante o
                beta, sem aviso prévio.
              </li>
            </ul>
          ),
        },

        {
          title:
            "Uso aceitável",

          body: (
            <p>
              Não é permitido sobrecarregar o
              serviço com acessos automatizados
              em massa nem usá-lo para
              redistribuir o conteúdo dos
              veículos.
            </p>
          ),
        },
      ]}
    />
  );
}
