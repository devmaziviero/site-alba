import { useState } from "react";
import Header from "../components/Header/Header";
import MenuOverlay from "../components/MenuOverlay/MenuOverlay";
import Footer from "../components/Footer/Footer";
import Button from "../components/Button/Button";
import DanaProcedimentosCarousel from "../components/DanaProcedimentosCarousel/DanaProcedimentosCarousel";
import ResultadosCarousel from "../components/ResultadosCarousel/ResultadosCarousel";
import "../styles/luane.css";
import estampaDana from "../assets/estampa-dana.png";
import luaneNomeImg from "../assets/laune.svg";
import luaneSobrenomeImg from "../assets/clauman.svg";
import iconDanaOnda from "../assets/icone-dana-onda.png";
import iconOnda from "../assets/icone-tratamento-onda.png";
import iconLuane1 from "../assets/icon-luane1.svg";
import iconLuane2 from "../assets/icon-luane2.svg";
import iconLuane3 from "../assets/icon-luane3.svg";
import sol from "../assets/sol-grande.png";
import solIcon from "../assets/sol.png";
import luanePhotoImg from "../assets/Luane Claumann.png";
import luaneCarrosselImg from "../assets/luane-carrosel.png";
import celLuaneImg from "../assets/cel-luane.svg";
import insta from "../assets/insta.png";
import wpp from "../assets/wpp.png";

export default function Luane() {
  const [menuOpen, setMenuOpen] = useState(false);
  const depoimentos = [
    {
      id: "dep-1",
      icon: iconLuane1,
      text: (
        <>
          "Esperei por isso a <strong>vida inteira</strong>. Faz anos que eu não passava
          um dia inteiro sem dor. Hoje já faz uma semana que <strong>não tomo nenhum remédio</strong>.
          Às vezes parece que estou sonhando... e <strong>não quero mais acordar</strong> desse sonho."
        </>
      ),
    },
    {
      id: "dep-2",
      icon: iconLuane2,
      text: (
        <>
          "Fazia meses que eu não dormia tão bem — <strong>que sono gostoso ! </strong>
           Não sei exatamente qual suplemento que você receitou está fazendo esse "milagre",
          talvez seja o conjunto de tudo. Estamos <strong>muito felizes</strong> com os resultados.
          <strong>Você é uma excelente profissional !</strong> Você literalmente cuida de dentro
          para fora, de forma individual e com muito cuidado."
        </>
      ),
    },
    {
      id: "dep-3",
      icon: iconLuane3,
      text: (
        <>
          "Lu, você foi um <strong>verdadeiro anjo</strong> que trouxe luz a um lugar
          onde eu já não imaginava que ainda existisse. Mais do que uma nutricionista,
          você se tornou uma amiga e terapeuta, sempre com escuta, acolhimento e sem julgamentos.
          Oro para que Deus continue te capacitando e te abençoando grandemente."
        </>
      ),
    },
  ];

  return (
    <>
      <Header
        variant="verde"
        onOpenMenu={() => setMenuOpen(true)}
      />

      {menuOpen && (
        <MenuOverlay
          active="doutora"
          onClose={() => setMenuOpen(false)}
        />
      )}

      <div className="luaneTopBar" />

      <main className="luanePage">
        <section className="luaneHeroStrip">
          <div
            className="luaneHeroBg"
            style={{ backgroundImage: `url(${estampaDana})` }}
          />

          <div className="luaneHeroLogos">
            <img
              src={luaneNomeImg}
              alt="Luane"
              className="luaneHeroLogoName"
            />

            <img
              src={luaneSobrenomeImg}
              alt="Claumann"
              className="luaneHeroLogoLastName"
            />
          </div>
        </section>

        <section className="luaneIntroLayout">
          <div className="luaneIntroLeft">
            <section className="luaneTextSection">
              <div className="luaneTextContent">
                <p>
                  Minha jornada na Nutrição começou no ano de 2000, quando iniciei minha
                  formação pela <strong>Universidade Federal do Paraná (UFPR)</strong>. Desde então,
                  venho construindo uma trajetória pautada na ciência, no cuidado
                  individualizado e no compromisso com a <strong>saúde real e sustentável.</strong>
                </p>

                <p>
                  Ao longo dos anos, aprofundei meus estudos em Nutrição Integrativa,
                  metabolismo, comportamento alimentar e estratégias personalizadas,
                  sempre com o objetivo de <strong>enxergar cada paciente como único</strong> —
                  respeitando sua história, sua rotina e suas necessidades.
                </p>

                <p>
                  Acredito que resultados verdadeiros vão muito além da balança. Eles
                  envolvem equilíbrio hormonal, saúde intestinal, bem-estar emocional,
                  autoestima e qualidade de vida. Por isso, meu trabalho é baseado em
                  <strong> evidências científicas, aliado à escuta atenta e ao acolhimento.</strong>
                </p>

                <p>
                  Hoje, ajudo pessoas a resgatarem sua saúde, sua confiança e sua melhor
                  versão, através de um acompanhamento <strong>humanizado, estratégico e
                  personalizado.</strong>
                </p>

                <p>
                  Cuidar de você é, para mim, mais do que uma profissão. <strong>É um propósito.</strong>
                </p>
              </div>
            </section>

            <section className="luaneSpecialtiesSection luaneSpecial">
              <h3 className="luaneSpecialtiesTitle">Especialidades:</h3>

              <div className="luaneSpecialties">
                <div className="luaneSpecialtyItem">
                  <img src={iconOnda} alt="" className="luaneSpecialtyIcon" />
                  <span>Nutrição Integrativa</span>
                </div>

                <div className="luaneSpecialtyItem">
                  <img src={iconOnda} alt="" className="luaneSpecialtyIcon" />
                  <span>Emagrecimento</span>
                </div>
              </div>
            </section>
          </div>

          <section className="luanePhotoSection">
            <img
              src={luanePhotoImg}
              alt="Luane Claumann"
              className="luanePhoto"
            />
          </section>
        </section>

        <div className="luaneProcedimentosDesktopBg">
          <section className="luaneProcedimentosIntro">
            <img
              src={iconOnda}
              alt=""
              className="luaneProcedimentosLogo"
            />

            <h2 className="luaneProcedimentosTitle">
              TRATAMENTOS E
              <br />
              PROCEDIMENTOS
            </h2>
          </section>

          <DanaProcedimentosCarousel
            items={[
              {
                id: "teste-genetico",
                image: luaneCarrosselImg,
                title: "Teste Genético",
                description:
                  "O teste genético analisa o DNA para identificar variações que influenciam o risco de doenças, metabolismo e resposta a nutrientes e medicamentos, permitindo decisões mais inteligentes e personalizadas em saúde. É indicado para homens e mulheres que buscam prevenção, nutrição individualizada, longevidade e possuem histórico familiar de doenças. Entre os principais benefícios estão a identificação de predisposições genéticas, avaliação do risco cardiovascular e o desenvolvimento de estratégias preventivas e terapêuticas mais assertivas para otimizar a saúde a longo prazo.",
                href: "/contato",
                buttonText: "Conhecer →",
                cardBackground: "#C09C5D",
                titleColor: "#674A16",
                buttonBorderColor: "#674A16",
              },
              {
                id: "teste-genetico-premium",
                image: luaneCarrosselImg,
                title: "Teste Genético Premium",
                description:
                  "O teste genético analisa o DNA para identificar variações que influenciam o risco de doenças, metabolismo e resposta a nutrientes e medicamentos, permitindo decisões mais inteligentes e personalizadas em saúde. É indicado para homens e mulheres que buscam prevenção, nutrição individualizada, longevidade e possuem histórico familiar de doenças. Entre os principais benefícios estão a identificação de predisposições genéticas, avaliação do risco cardiovascular e o desenvolvimento de estratégias preventivas e terapêuticas mais assertivas para otimizar a saúde a longo prazo.",
                href: "/contato",
                buttonText: "Conhecer →",
                cardBackground: "#173425",
                titleColor: "#D7C39E",
                buttonBorderColor: "rgba(192, 156, 93, 0.9)",
              },
              {
                id: "teste-genetico-personalizado",
                image: luaneCarrosselImg,
                title: "Teste Genético Personalizado",
                description:
                  "O teste genético analisa o DNA para identificar variações que influenciam o risco de doenças, metabolismo e resposta a nutrientes e medicamentos, permitindo decisões mais inteligentes e personalizadas em saúde. É indicado para homens e mulheres que buscam prevenção, nutrição individualizada, longevidade e possuem histórico familiar de doenças. Entre os principais benefícios estão a identificação de predisposições genéticas, avaliação do risco cardiovascular e o desenvolvimento de estratégias preventivas e terapêuticas mais assertivas para otimizar a saúde a longo prazo.",
                href: "/contato",
                buttonText: "Conhecer →",
                cardBackground: "#674A16",
                titleColor: "#D7C39E",
                buttonBorderColor: "rgba(192, 156, 93, 0.9)",
              },
            ]}
          />
        </div>

        <section className="luaneNutriSection">
          <h2 className="luaneNutriTitle">
            Nutrição
            Integrativa com
          </h2>

          <p className="luaneNutriSignature">Luane Claumann</p>

          <p className="luaneNutriText luaneNutriTextDesktop">
            A nutricionista <strong>Luane Claumann</strong> atua com uma abordagem integrativa
            e personalizada, focada em tratar as causas dos desequilíbrios do organismo,
            considerando fatores metabólicos, hormonais, inflamatórios e emocionais.
            Na Clínica Alba, desenvolve programas individualizados para emagrecimento saudável,
            menopausa, doenças autoimunes e prevenção da sarcopenia, com estratégias que vão além
            da dieta, incluindo suplementação e ajustes no estilo de vida.
            Seu objetivo é restaurar o equilíbrio do corpo e promover mais saúde,
            autonomia e qualidade de vida.
          </p>

          <p className="luaneNutriText luaneNutriTextMobile">
            A nutricionista Luane Claumann atua com uma abordagem integrativa e personalizada, focada em tratar as causas dos desequilíbrios do organismo, considerando fatores metabólicos, hormonais, inflamatórios e emocionais. Na Clínica Alba, desenvolve programas individualizados para emagrecimento saudável, menopausa, doenças autoimunes e prevenção da sarcopenia, com estratégias que vão além da dieta, incluindo suplementação e ajustes no estilo de vida. Seu objetivo é restaurar o equilíbrio do corpo e promover mais saúde, autonomia e qualidade de vida.
          </p>
        <div className="luaneDepoimentosHeader">
            <img src={sol} alt="" className="luaneDepoimentosSun" />
          </div>
        </section>

        <section className="luaneDepoimentosSection">
          <h3 className="luaneDepoimentosTitle">Depoimentos</h3>
          <div className="luaneDepoimentosCards">
            {depoimentos.map((depoimento) => (
              <article key={depoimento.id} className="luaneDepoimentoCard">
                <div className="luaneDepoimentoBadge">
                  <img src={depoimento.icon} alt="" className="luaneDepoimentoBadgeIcon" />
                </div>

                <p className="luaneDepoimentoText">{depoimento.text}</p>

                <span className="luaneDepoimentoStars" aria-label="Avaliação de 3 estrelas">☆☆☆</span>
              </article>
            ))}
          </div>
        </section>

        <section className="luaneResultadosSection">
          <div className="luaneResultadosHeader">
            <img src={iconOnda} alt="" className="luaneResultadosIcon" />
            <h3 className="luaneResultadosTitle">Resultados</h3>
          </div>

          <ResultadosCarousel />
        </section>

        <section className="luaneInstagramSection">
          <div className="luaneInstagramContent">
            <Button href="/contato">SOLICITAR ORÇAMENTO →</Button>

            <img src={iconOnda} alt="" className="luaneInstagramIcon" />

            <h3 className="luaneInstagramTitle">
              SIGA <strong style={{ fontWeight: 700 }}>@LUANECLAUMANN</strong>
              <br />
              NO INSTAGRAM
            </h3>

            <div className="luaneInstagramDesktopLayout">
              <div className="luaneInstagramPhoneWrap">
                <img
                  src={celLuaneImg}
                  alt="Instagram da Luane Claumann"
                  className="luaneInstagramPhone"
                />
              </div>

              <aside className="luaneInstagramDesktopInfo" aria-label="Informações da Clínica Alba">
                <div className="luaneInstagramDesktopHeading">
                  <img src={iconOnda} alt="" className="luaneInstagramDesktopHeadingIcon" />
                  <h4 className="luaneInstagramDesktopHeadingTitle">
                    <span className="luaneInstagramDesktopHeadingLine">SIGA <strong style={{ fontWeight: 700 }}>@LUANECLAUMANN</strong></span>
                    <br />
                    NO INSTAGRAM
                  </h4>
                </div>

                <div className="luaneInstagramInfoBlocks">
                  <div className="luaneInstagramInfoBlock">
                    <span className="luaneInstagramInfoLabel">ENDEREÇO</span>
                    <p>Rua 3700, n167, sala 01. Centro. Balneário Camboriu-SC</p>
                  </div>

                  <div className="luaneInstagramInfoBlock">
                    <span className="luaneInstagramInfoLabel">CONTATO</span>
                    <p>(47) 99929-6052</p>
                  </div>
                </div>

                <span className="luaneInstagramFollowLabel">ACOMPANHE</span>

                <div className="luaneInstagramSocials" aria-label="Redes sociais">
                  <a href="#" aria-label="Instagram" className="luaneInstagramSocialBtn">
                    <img src={insta} alt="" />
                  </a>
                  <a href="#" aria-label="WhatsApp" className="luaneInstagramSocialBtn">
                    <img src={wpp} alt="" />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer active="doutora" />
    </>
    );
}
