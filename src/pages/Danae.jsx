import { useState } from "react";
import Header from "../components/Header/Header";
import MenuOverlay from "../components/MenuOverlay/MenuOverlay";
import Footer from "../components/Footer/Footer";
import logoDana from "../assets/logo-dana.png";
import estampaDana from "../assets/estampa-dana.png";
import iconDanaOnda from "../assets/icone-dana-onda.png";
import danaeMain from "../assets/danae-main.png";
import danaTratamento from "../assets/dana-tratamento.svg";
import iconOnda from "../assets/icone-tratamento-onda.png";
import solGrande from "../assets/sol-grande.png";
import procedimentoImg1 from "../assets/1.png";
import procedimentoImg2 from "../assets/tratamentos-card2.png";
import procedimentoImg3 from "../assets/tratamentos-card3.png";
import procedimentoImg4 from "../assets/tratamentos-card4.png";
import cabeloDanaPage from "../assets/cabelo-dana-page.png";
import FormCarousel from "../components/FormCarousel/FormCarousel";
import DanaProcedimentosCarousel from "../components/DanaProcedimentosCarousel/DanaProcedimentosCarousel";
import "../styles/danae.css";

export default function Danae() {
    const [menuOpen, setMenuOpen] = useState(false);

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

            {/* Faixa dourada */}
            <div className="danaeTopBar" />

            {/* Faixa verde da doutora */}
            <section className="danaeHero">
                <div
                    className="danaeHeroBg"
                    style={{ backgroundImage: `url(${estampaDana})` }}
                />
                <img
                    src={logoDana}
                    alt="Dra. Danâe Von Holleben"
                    className="danaeHeroLogo"
                />
            </section>

            <section className="danaeIntroLayout">
                <div className="danaeIntroLeft">
                    <section className="danaeTextSection">
                        <div className="danaeTextContent">
                            <p>
                                Com uma trajetória médica iniciada em 2020 em Ribeirão Preto, um dos{" "}
                                <strong>principais polos de saúde do país</strong>, a Dra. Dânae Von
                                Holleben consolidou sua carreira através de uma busca contínua pelo
                                refinamento <strong>técnico e científico</strong>.
                            </p>

                            <p>
                                Especialista em restauração capilar, possui dupla pós-graduação na área:
                                em <strong>Tricologia e Transplante Capilar</strong> pela renomada BWS e em{" "}
                                <strong>Ciências Capilares</strong> pelo Capitech.
                            </p>

                            <p>
                                Atuando especificamente na <strong>cirurgia de Transplante Capilar,
                                    Barba e Sobrancelha</strong> e Tricologia desde 2022, a médica combina
                                rigor técnico com uma visão estética apurada, oferecendo resultados que
                                priorizam a naturalidade e a <strong>recuperação da autoestima</strong>.
                            </p>

                            <p>
                                Atualmente, traduz sua visão de <strong>excelência e atendimento
                                    humanizado</strong> à frente da Clínica Alba, empreendimento que lidera
                                em sociedade com Luane Claumann. Sua gestão é marcada pelo compromisso
                                com a inovação tecnológica e o <strong>bem-estar integral do paciente</strong>.
                            </p>
                        </div>
                    </section>

                    <section className="danaeSpecial">
                        <h3 className="danaeSpecialtiesTitle">Especialidades:</h3>

                        <div className="danaeSpecialties">
                            <div className="danaeSpecialtyItem">
                                <img src={iconOnda} alt="" className="danaeSpecialtyIcon" />
                                <span>Tricologia Capilar</span>
                            </div>

                            <div className="danaeSpecialtyItem">
                                <img src={iconOnda} alt="" className="danaeSpecialtyIcon" />
                                <span>Transplante Capilar</span>
                            </div>
                        </div>

                        <a className="danaeOutlineBtn danaeOutlineBtnDesktop" href="/#tratamentos">
                            Conheça nossos tratamentos
                            <svg
                                className="danaeOutlineArrow"
                                width="20"
                                height="20"
                                viewBox="0 0 21 21"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M14.875 16.625L13.6281 15.4L17.6531 11.375H3.5V9.625H17.6531L13.65 5.6L14.875 4.375L21 10.5L14.875 16.625Z"
                                    fill="currentColor"
                                />
                            </svg>
                        </a>
                    </section>
                </div>

                <section className="danaePhotoSection">
                    <img
                        src={danaeMain}
                        alt="Dra. Danâe Von Holleben"
                        className="danaePhoto"
                    />

                    <a className="danaeOutlineBtn danaeOutlineBtnMobile" href="/#tratamentos">
                        Conheça nossos tratamentos
                        <svg
                            className="danaeOutlineArrow"
                            width="20"
                            height="20"
                            viewBox="0 0 21 21"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M14.875 16.625L13.6281 15.4L17.6531 11.375H3.5V9.625H17.6531L13.65 5.6L14.875 4.375L21 10.5L14.875 16.625Z"
                                fill="currentColor"
                            />
                        </svg>
                    </a>
                </section>
            </section>

            {/* <section className="danaTratamentoSection">
                <img
                    src={danaTratamento}
                    alt="Transplante Capilar"
                    className="danaTratamentoVisual"
                />

                <div className="danaTratamentoContent">
                    <p>
                        O transplante capilar, além de um procedimento estético.
                        Ele é um cuidado médico preciso, que respeita a individualidade
                        de cada paciente e atua diretamente na autoestima e na qualidade
                        de vida.
                    </p>

                    <p>
                        Meu olhar é sempre clínico e humano: analisar a causa da queda,
                        entender a história capilar e indicar a técnica mais adequada
                        para que os fios sejam restaurados de forma natural, segura
                        e duradoura.
                    </p>


                    <div className="danaPerguntaBox">
                        <p>
                            Porque acontece a queda de cabelo e como o transplante
                            capilar ajuda a devolver sua auto estima?
                        </p>
                    </div>

                    <div className="danaPerguntaText">
                        <p>
                            A queda de cabelo pode ocorrer por fatores genéticos,
                            hormonais, estresse ou alterações na saúde do couro
                            cabeludo. Com o tempo, os fios afinam, perdem força e
                            podem deixar <strong>falhas permanentes</strong> se não houver
                            o tratamento adequado.
                        </p>

                        <p>
                            <strong>O transplante capilar</strong> é indicado quando os
                            folículos já não respondem a tratamentos clínicos,
                            redistribuindo <strong>fios saudáveis</strong> para as áreas
                            afetadas e devolvendo densidade, naturalidade e
                            confiança.
                        </p>
                    </div>
                </div>
            </section> */}

            <div className="danaProcedimentosDesktopBg">
                <section className="danaProcedimentosIntro">
                    <img
                        src={iconOnda}
                        alt=""
                        className="danaProcedimentosLogo"
                    />

                    <h2 className="danaProcedimentosTitle">
                        TRATAMENTOS E
                        <br />
                        PROCEDIMENTOS
                    </h2>
                </section>

                <DanaProcedimentosCarousel
                    items={[
                        {
                            id: "transplante-capilar-1",
                            image: procedimentoImg1,
                            title: "Transplante capilar",
                            subtitle: "A solução definitiva para a calvície, unindo ciência e arte.",
                            description:
                                "O transplante capilar redistribui folículos saudáveis para áreas com falhas, devolvendo densidade e contorno de forma natural. É um procedimento seguro, com resultado duradouro e ganho real de autoestima.",
                            href: "/contato",
                            buttonText: "Conhecer →",
                            cardBackground: "#506C60",
                            imagePosition: "50% 30%",
                        },
                        {
                            id: "transplante-capilar-2",
                            image: procedimentoImg2,
                            title: "Transplante de Barba",
                            subtitle: "MASCULINIDADE E CONTORNOS DEFINIDOS PARA UM ROSTO MARCANTE.",
                            description:
                                "O transplante de barba utiliza folículos do próprio paciente para preencher falhas e desenhar um contorno mais harmonioso. O resultado é natural, duradouro e fortalece a presença facial com mais confiança.",
                            href: "/contato",
                            buttonText: "Conhecer →",
                            cardBackground: "#C09C5D",
                            titleColor: "#6A5631",
                            subtitleColor: "#6A5631",
                            descriptionColor: "rgba(255, 255, 255, 0.9)",
                            buttonBorderColor: "#7C6640",
                            buttonTextColor: "#FFF5E1",
                            imagePosition: "50% 52%",
                        },
                        {
                            id: "transplante-capilar-3",
                            image: procedimentoImg3,
                            title: "Transplante de sobrancelha",
                            subtitle: "A SUTILEZA QUE TRANSFORMA E EMOLDURA O OLHAR.",
                            description:
                                "O transplante de sobrancelha reposiciona fios finos do couro cabeludo para corrigir falhas e reconstruir o desenho com naturalidade. O resultado é delicado, tridimensional e valoriza a expressão do rosto com mais harmonia.",
                            href: "/contato",
                            buttonText: "Conhecer →",
                            cardBackground: "linear-gradient(135deg, #0F4A31 0%, #173425 100%)",
                            titleColor: "#C09C5D",
                            subtitleColor: "#C09C5D",
                            descriptionColor: "rgba(255, 255, 255, 0.82)",
                            buttonBorderColor: "#C09C5D",
                            buttonTextColor: "#F1E5CF",
                            imagePosition: "50% 46%",
                        },
                        {
                            id: "transplante-capilar-4",
                            image: procedimentoImg4,
                            title: "Terapia Capilar Avançada",
                            subtitle: "A CIÊNCIA A SERVIÇO DA SAÚDE E DA LONGEVIDADE DOS FIOS.",
                            description:
                                "A terapia capilar avançada combina protocolos clínicos não invasivos para controlar a queda, fortalecer a raiz e recuperar a saúde do couro cabeludo. É indicada para fios enfraquecidos, afinamento e preparação pré ou pós-transplante, com resultados progressivos, naturais e duradouros.",
                            href: "/contato",
                            buttonText: "Conhecer →",
                            cardBackground: "#D1BB90",
                            titleColor: "#6A4F26",
                            subtitleColor: "#6A4F26",
                            descriptionColor: "#6A4F26",
                            buttonBorderColor: "#8B6A3A",
                            buttonTextColor: "#6A4F26",
                            imagePosition: "56% 40%",
                        },
                    ]}
                />
            </div>

            <section className="danaTratamentosDesktopSection" aria-label="Tratamentos capilares da Dra. Dânae">
                <div className="danaTratamentosDesktopInner">
                    <h2 className="danaTratamentosDesktopTitle">Tratamentos Capilares</h2>

                    <p className="danaTratamentosDesktopSignature">Danaê Von Holleban</p>

                    <p className="danaTratamentosDesktopText">
                        Na Clínica Alba, a Dra. Dânae se destaca pelo profissionalismo, pela dedicação e
                        pelo compromisso com a excelência em cada atendimento. Sua atuação é marcada por um
                        olhar atento às necessidades individuais, sempre priorizando segurança, naturalidade
                        e bem-estar.
                    </p>

                    <p className="danaTratamentosDesktopText">
                        Com postura ética e foco em resultados de alta qualidade, conduz cada tratamento de
                        forma personalizada, unindo conhecimento técnico, sensibilidade estética e cuidado
                        humanizado. Seu propósito é proporcionar mais confiança, autoestima e qualidade de
                        vida aos pacientes, oferecendo uma experiência acolhedora e segura em todas as etapas
                        do processo.
                    </p>

                    <img
                        src={solGrande}
                        alt=""
                        className="danaTratamentosDesktopSun"
                    />
                </div>
            </section>

            <section className="danaQuedaDesktopSection" aria-label="Queda de cabelo e transplante capilar">
                <div className="danaQuedaDesktopInner">
                    <div className="danaQuedaDesktopContent">
                        <h3 className="danaQuedaDesktopTitle">
                            Porque acontece a queda de cabelo e como o transplante capilar ajuda a
                            devolver sua alto estima?
                        </h3>

                        <p className="danaQuedaDesktopText">
                            A queda de cabelo pode ocorrer por fatores genéticos, hormonais, estresse ou
                            alterações na saúde do couro cabeludo. Com o tempo, os fios afinam, perdem
                            força e podem deixar <strong>falhas permanentes</strong> se não houver o tratamento
                            adequado. <strong>O transplante capilar</strong> é indicado quando os folículos já não
                            respondem a tratamentos clínicos, redistribuindo <strong>fios saudáveis</strong> para as
                            áreas afetadas e devolvendo densidade, naturalidade e confiança.
                        </p>
                    </div>

                    <img
                        src={cabeloDanaPage}
                        alt="Queda capilar"
                        className="danaQuedaDesktopImage"
                    />
                </div>
            </section>

            <section className="danaFormSection">
                <img
                    src={iconOnda}
                    alt=""
                    className="danaFormIcon"
                />

                <div className="danaFormContent">
                    <h2 className="danaFormTitle">
                        QUER SABER SE VOCÊ JÁ APRESENTA SINAIS DE
                        QUEDA OU SE PODE SOFRER COM A CALVÍCIE NO FUTURO?
                    </h2>

                    <p className="danaFormSubtitle">
                        Responda o formulário abaixo e entre em contato
                        com um especialista.
                    </p>

                    <FormCarousel
                        questions={[
                            {
                                id: "q1",
                                number: 1,
                                question: "Como você define sua queda de cabelo hoje?",
                                label: "Queda de cabelo",
                                options: [
                                    "Leve (queda discreta, pouco perceptível)",
                                    "Moderada (falhas visíveis em algumas áreas)",
                                    "Intensa (falhas bem aparentes ou áreas sem cabelo)",
                                    "Não sei dizer ao certo",
                                ],
                            },
                            {
                                id: "q2",
                                number: 2,
                                question: "Em qual região você mais percebe a perda de cabelo?",
                                label: "Região afetada",
                                options: [
                                    "Entradas",
                                    "Topo da cabeça",
                                    "Coroa",
                                    "Mais de uma área",
                                    "Região frontal",
                                    "Queda difusa (no geral)",
                                ],
                            },
                            {
                                id: "q3",
                                number: 3,
                                question: "Há quanto tempo você percebe essa queda?",
                                label: "Tempo de queda",
                                options: [
                                    "Menos de 1 ano",
                                    "Entre 1 e 3 anos",
                                    "Entre 3 e 5 anos",
                                    "Mais de 5 anos",
                                ],
                            },
                            {
                                id: "q4",
                                number: 4,
                                question: "Alguém na sua família também tem ou teve calvície?",
                                label: "Histórico familiar",
                                options: [
                                    "Sim, pai ou mãe",
                                    "Sim, avós",
                                    "Não",
                                    "Não sei informar",
                                ],
                            },
                            {
                                id: "q5",
                                number: 5,
                                question: "Você já tentou algum tratamento capilar antes?",
                                label: "Tratamentos anteriores",
                                options: [
                                    "Nenhum",
                                    "Medicamentos tópicos (loções, sprays)",
                                    "Medicamentos orais",
                                    "Procedimentos estéticos",
                                    "Já fiz transplante capilar",
                                ],
                            },
                            {
                                id: "q6",
                                number: 6,
                                question: "Como você descreve seu couro cabeludo?",
                                label: "Couro cabeludo",
                                options: [
                                    "Oleoso",
                                    "Seco",
                                    "Sensível",
                                    "Com caspa ou descamação",
                                    "Não sei dizer",
                                ],
                            },
                            {
                                id: "q7",
                                number: 7,
                                question: "Possui algum diagnóstico de saúde atualmente?",
                                label: "Diagnóstico de saúde",
                                options: [
                                    "Não",
                                    "Sim, mas controlado",
                                    "Sim, em tratamento",
                                ],
                            },
                            {
                                id: "q8",
                                number: 8,
                                question: "Usa algum medicamento de forma contínua?",
                                label: "Uso contínuo de medicamentos",
                                options: [
                                    "Não",
                                    "Sim",
                                ],
                            },
                            {
                                id: "q9",
                                number: 9,
                                question: "Seu nível de estresse no dia a dia é:",
                                label: "Nível de estresse",
                                options: [
                                    "Baixo",
                                    "Moderado",
                                    "Alto",
                                    "Muito alto",
                                ],
                            },
                            {
                                id: "q10",
                                number: 10,
                                question: "O que mais te incomoda hoje em relação ao seu cabelo?",
                                label: "Principal incômodo",
                                options: [
                                    "Diminuição da densidade",
                                    "Entradas marcadas",
                                    "Falta de volume",
                                    "Aparência envelhecida",
                                    "Impacto na autoestima",
                                ],
                                isLast: true, // útil para exibir o botão "Enviar formulário"
                            },
                        ]}
                    />

                </div>
            </section>

            <div className="danaSunWrap">
                <img
                    src={solGrande}
                    alt=""
                    className="danaSunLogo"
                />
            </div>

            {/* Conteúdo virá depois */}

            <Footer active="doutora" />
        </>
    );
}
