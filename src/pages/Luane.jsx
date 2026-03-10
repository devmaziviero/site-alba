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
import luaneCardImg2 from "../assets/tratamentos-card-luane2.png";
import luaneCardImg3 from "../assets/tratamentos-card-luane3.png";
import luaneCardImg4 from "../assets/tratamentos-card-luane4.svg";
import luaneCardImg5 from "../assets/tratamentos-card-luane5.jpg";
import celLuaneImg from "../assets/cel-luane.svg";
import insta from "../assets/insta.png";
import wpp from "../assets/wpp.png";
import luaneCardImg1 from "../assets/luane-carrosel.png";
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
                id: "luane-card-1",
                image: luaneCardImg1,
                title: "Teste Genético",
                subtitle: "SEU DNA COMO GUIA PARA DECISÕES MAIS INTELIGENTES EM SAÚDE.",
                description:
                  "O teste genético é um exame que analisa o DNA para identificar variações que podem influenciar o risco de doenças, o metabolismo e a resposta a nutrientes e medicamentos, permitindo um cuidado preventivo e totalmente personalizado. É indicado para homens e mulheres que desejam investir em saúde de forma estratégica, especialmente quem possui histórico familiar de doenças genéticas ou crônicas, ou busca nutrição individualizada e longevidade. Entre os principais benefícios estão a identificação de predisposições a condições como doenças cardiovasculares, trombofilias, Alzheimer e hemocromatose hereditária, além da possibilidade de planejar estratégias nutricionais e tratamentos mais assertivos, promovendo prevenção e otimização da saúde a longo prazo.",
                href: "/contato",
                buttonText: "Conhecer →",
                cardBackground: "#C4A262",
                titleColor: "#74613D",
                subtitleColor: "#74613D",
                descriptionColor: "#F5E8CF",
                buttonBorderColor: "#8A7245",
                buttonTextColor: "#F5E8CF",
              },
              {
                id: "luane-card-2",
                image: luaneCardImg2,
                title: "Bioimpedância",
                subtitle: "PRECISÃO CIENTÍFICA PARA ENTENDER SEU CORPO ALÉM DO PESO.",
                description:
                  "A bioimpedância é um exame que avalia a composição corporal por meio de uma corrente elétrica de baixa intensidade, permitindo identificar com precisão o percentual de gordura, massa magra, gordura visceral, nível de hidratação e outros indicadores importantes da saúde metabólica. É indicado para homens e mulheres que desejam entender melhor seu corpo, pacientes em acompanhamento nutricional ou médico, pessoas em processo de emagrecimento, ganho de massa muscular ou reeducação alimentar, além de atletas e indivíduos que buscam prevenção e controle de condições metabólicas. Entre os principais benefícios estão a análise corporal detalhada, o acompanhamento claro da evolução ao longo do tratamento, a personalização de estratégias nutricionais e terapêuticas e o suporte para decisões mais assertivas, seguras e eficazes em saúde e performance.",
                href: "/contato",
                buttonText: "Conhecer →",
                cardBackground: "#557869",
                titleColor: "#D7C39E",
                subtitleColor: "#D7C39E",
                descriptionColor: "#DFE8E3",
                buttonBorderColor: "#C7AD79",
                buttonTextColor: "#EADCC0",
              },
              {
                id: "luane-card-3",
                image: luaneCardImg3,
                title: "Testes de Intolerância Alimentar",
                subtitle: "DESCUBRA O QUE SEU CORPO REALMENTE TOLERA E SINTA A DIFERENÇA.",
                description:
                  "Os testes de intolerância alimentar identificam reações do organismo a determinados alimentos, detectando intolerâncias, sensibilidades ou alergias que podem impactar diretamente a saúde e o bem-estar. São indicados para homens e mulheres que apresentam desconfortos após as refeições, sintomas digestivos recorrentes, inflamações frequentes, fadiga, dores de cabeça ou suspeita de intolerâncias e alergias alimentares. Entre os principais benefícios estão a identificação precisa de alimentos que provocam reações adversas, a redução de sintomas digestivos e inflamatórios, a adaptação alimentar segura com substituições adequadas e a melhora da saúde gastrointestinal, promovendo uma digestão mais eficiente e melhor absorção de nutrientes.",
                href: "/contato",
                buttonText: "Conhecer →",
                cardBackground: "#D8C39A",
                titleColor: "#6A4F26",
                subtitleColor: "#6A4F26",
                descriptionColor: "#6A4F26",
                buttonBorderColor: "#7D6335",
                buttonTextColor: "#6A4F26",
              },
              {
                id: "luane-card-4",
                image: luaneCardImg4,
                title: "Teste de Microbioma Intestinal",
                subtitle: "O EQUILIBRIO DO SEU INTESTINO COMO BASE DA SUA SAUDE.",
                description:
                  "O teste de microbioma intestinal avalia a composicao das bacterias presentes no intestino, identificando possiveis desequilibrios da flora intestinal e seu impacto na saude digestiva, imunologica e metabolica. E indicado para pessoas com sintomas gastrointestinais frequentes, disturbios digestivos, doencas inflamatorias intestinais, pacientes em acompanhamento nutricional e individuos que desejam otimizar sua saude de forma preventiva. Entre os principais beneficios estao a identificacao precisa de alteracoes no microbioma, a compreensao de como a alimentacao influencia o funcionamento intestinal, a possibilidade de ajustes dieteticos personalizados e a melhora global da digestao, da imunidade e do bem-estar geral.",
                href: "/contato",
                buttonText: "Conhecer →",
                cardBackground: "#0E4B34",
                titleColor: "#D7C39E",
                subtitleColor: "#CDB486",
                descriptionColor: "#D6E0DA",
                buttonBorderColor: "#C09C5D",
                buttonTextColor: "#F2E2C6",
              },
              {
                id: "luane-card-5",
                image: luaneCardImg5,
                title: "Tecnologias de Epigenética (Em breve)",
                subtitle: "TECNOLOGIA AVANÇADA PARA ATIVAR O MELHOR DA SUA GENÉTICA.",
                description:
                  "Tecnologias avançadas desenvolvidas nos Estados Unidos voltadas ao estímulo da epigenética, área da ciência que estuda como fatores ambientais e hábitos de vida influenciam a expressão dos genes, promovendo uma abordagem moderna e personalizada da saúde. São indicadas para homens e mulheres que buscam prevenção, longevidade e melhora da performance física e mental, especialmente pacientes em programas de medicina integrativa e pessoas interessadas em inovação aplicada ao cuidado individualizado. Entre os principais benefícios estão o estímulo à expressão genética positiva, o apoio à prevenção de doenças crônicas, a otimização de resultados terapêuticos e a integração estratégica entre genética, estilo de vida e tecnologia de ponta para promover saúde a longo prazo.",
                href: "/contato",
                buttonText: "Conhecer →",
                cardBackground: "#557869",
                titleColor: "#D7C39E",
                subtitleColor: "#D7C39E",
                descriptionColor: "#DFE8E3",
                buttonBorderColor: "#C7AD79",
                buttonTextColor: "#EADCC0",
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
                  <a
                    href="https://www.instagram.com/clinicaalba_/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="luaneInstagramSocialBtn"
                  >
                    <img src={insta} alt="" />
                  </a>
                  <a
                    href="https://wa.me/5547996155200"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="luaneInstagramSocialBtn"
                  >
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
