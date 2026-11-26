"use client";

import { Star, MessageCircleHeart } from "lucide-react";
import type { Testimonial } from "../types/ui";
import { motion } from "framer-motion";

// Avaliações reais publicadas no Google (nomes abreviados).
// Para incluir outra, copie um bloco e preencha id, name e comment.
const testimonials: Testimonial[] = [
  {
    id: "g1",
    name: "Marina V.",
    rating: 5,
    comment: "A melhor escola e hospedagem de doguinhos! Minha cachorrinha ama os titios Larissa e Otávio e evoluiu muito frequentando a Ohana. Tenho total confiança e indico para todos!",
    avatarUrl: "",
  },
  {
    id: "g2",
    name: "Rubens Z.",
    rating: 5,
    comment: "Deixei minha cachorrinha hospedada com eles por três dias e fiquei positivamente surpreso. Eles enviam notificações periódicas sobre as atividades que estão sendo feitas no momento, gravam vídeos, pedem autorização antes de fazer alguma coisa que possa desagradar o tutor, enfim, tive uma experiência excelente com o Otávio e a Larissa. Em breve, vou matricular minha cachorrinha na escola para que ela desenvolva um pouco mais suas habilidades sociais. Super recomendo!",
    avatarUrl: "",
  },
  {
    id: "g3",
    name: "Angélica T.",
    rating: 5,
    comment: "A palavra para definir a Ohana é CONFIANÇA! Eles se preocupam com todos os detalhes e cuidam com muito amor dos nossos cachorrinhos. Pandora Lúcia já frequenta a escola há mais de um ano e a hospedagem sempre que preciso. Eles fazem várias atividades que ajudam no comportamento e controle emocional dos bichinhos. Tenho total confiança no trabalho desenvolvido por eles!!",
    avatarUrl: "",
  },
  {
    id: "g4",
    name: "Fernanda F.",
    rating: 5,
    comment: "A Larissa e o Otávio são incríveis na gestão da Ohana. Eles se dedicam muito aos cachorrinhos. A minha cachorrinha foi para lá bem reativa e medrosa, com traumas de banho e eles têm todo o cuidado com ela para fazer com que isso melhore. Vejo cada vez mais diferença no comportamento dela. Eles são ainda muito organizados, atenciosos e muito criativos, com atividades sempre diferentes para os doguinhos. Sinto que eles fazem tudo com muito amor, o que reflete no trabalho maravilhoso deles.",
    avatarUrl: "",
  },
  {
    id: "g5",
    name: "Naíme Z.",
    rating: 5,
    comment: "Perfeita!!!! Espaço limpo, organizado com excelente infraestrutura. A equipe é treinada e capacitada. Os animais fazem atividades educativas. O comportamento do meu cão melhorou completamente! SEMPRE indico!",
    avatarUrl: "",
  },
  {
    id: "g6",
    name: "Marcelo G.",
    rating: 5,
    comment: "Excelente lugar. Todos têm muito carinho e cuidado com os doguinhos. Minha cadelinha ama ir pra escola e se hospedar lá, o que me dá tranquilidade para poder viajar com tranquilidade. Recomendo demais!",
    avatarUrl: "",
  },
  {
    id: "g7",
    name: "Igor A.",
    rating: 5,
    comment: "Pessoas incríveis tratam seu Pet com todo carinho e zelo! Possuem grandes conhecimentos de adestramento. Deixamos nosso cãozinho quando viajamos com muita segurança e confiança.",
    avatarUrl: "",
  },
  {
    id: "g8",
    name: "Thais N.",
    rating: 5,
    comment: "Amamos o carinho e atenção que o Otávio e a Larissa têm com a nossa cachorrinha, além de conhecerem bem sobre o comportamento animal e nos auxiliarem a melhorar o convívio da Stella com outros cachorros e com pessoas, com treinos e atividades para casa! Indicamos sem sombra de dúvidas!",
    avatarUrl: "",
  },
  {
    id: "g9",
    name: "Wexley F.",
    rating: 5,
    comment: "O melhor local para deixar seu cachorro, além do carinho pelos animais a Ohana conta com treinamento e adestramento. Eles são simplesmente incríveis!",
    avatarUrl: "",
  },
  {
    id: "g10",
    name: "Dynz M.",
    rating: 5,
    comment: "Melhor lugar pra deixar os doguinhos! Meus cachorros amam e eu tive uma experiência ótima! Com toda certeza voltaremos outras vezes!!!",
    avatarUrl: "",
  },
  {
    id: "g11",
    name: "Bárbara C.",
    rating: 5,
    comment: "Profissionais capacitados, ótimo espaço. Recomendo muito!",
    avatarUrl: "",
  },
  {
    id: "g12",
    name: "Andrea O.",
    rating: 5,
    comment: "Melhor lugar para deixar os cães. Eu indico pra todo mundo! Trabalho lindo demais!!!",
    avatarUrl: "",
  },
  {
    id: "g13",
    name: "Mariana P.",
    rating: 5,
    comment: "Só tenho elogios para a Ohana! Meu filhote canino frequenta a escola. Ele sempre entra pra escola muito feliz! Melhorou demais o comportamento depois que começou a conviver com os amigos e receber as orientações do Tio Otávio e da Tia Larissa! Eles são fantásticos e super criativos com as datas comemorativas! São muito carinhosos e cuidadosos com os nossos docinhos. Super indico!!!",
    avatarUrl: "",
  },
  {
    id: "g14",
    name: "Renata V.",
    rating: 5,
    comment: "Está sendo uma experiência muito positiva para meu Biduzinho. Os proprietários são muito atenciosos e carinhosos. Agradeço todo cuidado e atenção.",
    avatarUrl: "",
  },
  {
    id: "g15",
    name: "Anna Luíza",
    rating: 5,
    comment: "Pessoas excepcionalmente incríveis!! Boa recepção, qualidade para os cães e muito carinho envolvido! Está sendo uma ótima oportunidade fazer parte da família Ohana.",
    avatarUrl: "",
  },
  {
    id: "g16",
    name: "Noemy T.",
    rating: 5,
    comment: "Super recomendo! Lugar de confiança e profissionais capacitados para lidar com seu cão. Nota mil!",
    avatarUrl: "",
  },
  {
    id: "g17",
    name: "Camila G.",
    rating: 5,
    comment: "O melhor lugar que meus cães já ficaram! Amei o trabalho deles! Simplesmente magnífico!",
    avatarUrl: "",
  },
  {
    id: "g18",
    name: "Vagner S.",
    rating: 5,
    comment: "Serviço impecável, fora o atendimento, simplesmente maravilhoso.",
    avatarUrl: "",
  },
  {
    id: "g19",
    name: "Nivaldo O.",
    rating: 5,
    comment: "Excelentes profissionais! Recomendo muito!",
    avatarUrl: "",
  },
];

// Cores do círculo com a inicial (alternam entre os cards)
const avatarColors = [
  "bg-blue-50 text-blue-600",
  "bg-amber-50 text-amber-600",
  "bg-rose-50 text-rose-600",
  "bg-emerald-50 text-emerald-600",
  "bg-purple-50 text-purple-600",
  "bg-cyan-50 text-cyan-600",
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" as const },
  viewport: { once: true, margin: "-10% 0px -10% 0px" },
};

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-14 sm:py-24 relative scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm mb-5">
            <MessageCircleHeart className="h-4 w-4 shrink-0" />
            <span>Quem confia na Ohana</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            <span className="text-primary">Depoimentos</span>
          </h2>

          <div className="mx-auto mt-4 h-1.5 w-16 rounded-full bg-primary" />

          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
            Avaliações reais de tutores, publicadas no Google.
          </p>
        </motion.div>

        {/* Colunas que se encaixam, porque os depoimentos têm tamanhos diferentes */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 sm:gap-5">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              {...fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" as const, delay: (idx % 3) * 0.05 }}
              className="mb-4 sm:mb-5 break-inside-avoid rounded-[24px] sm:rounded-[28px] border border-slate-200 bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold ${avatarColors[idx % avatarColors.length]}`}
                  aria-hidden="true"
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-extrabold text-slate-900">{t.name}</div>
                  <div
                    className="flex items-center gap-1 mt-1"
                    role="img"
                    aria-label={`Nota ${t.rating} de 5`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={i < t.rating ? "h-4 w-4 fill-amber-400 text-amber-400" : "h-4 w-4 text-slate-300"}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                “{t.comment}”
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}