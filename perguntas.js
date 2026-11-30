export const perguntas = [
  {
    caminho: "A",
    enunciado: "A recrutadora recebe você. Como começa a entrevista?",
    alternativas: [
      {
        texto: "Chegar atrasado e reclamar que a empresa deveria ter esperado.",
        afirmacao: ["Você chegou atrasado e culpou a empresa."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora encerra a conversa. Pontualidade e respeito fazem parte da primeira impressão; desta vez, você não foi contratado(a).",
      },
      {
        texto: "Cumprimentar com cordialidade, apresentar-se e agradecer pela oportunidade.",
        afirmacao: ["Você se apresentou com cordialidade e agradeceu pela oportunidade."],
        tipo: "entrada",
        pontos: 2,
        proxima: 1,
      },
      {
        texto: "Esperar a orientação para se sentar e iniciar a conversa com educação.",
        afirmacao: ["Você esperou a orientação e iniciou a conversa com educação."],
        tipo: "entrada",
        pontos: 1,
        proxima: 1,
      },
    ],
  },
  {
    caminho: "B",
    enunciado: "Como você se apresenta à recrutadora?",
    alternativas: [
      {
        texto: "Mencionar uma experiência que ajude a recrutadora a conhecer melhor seu perfil.",
        afirmacao: ["Você destacou uma experiência que ajuda a recrutadora a conhecer seu perfil."],
        tipo: "trocar",
        pontos: 1,
        proxima: 2,
      },
      {
        texto: "Resumir sua formação e destacar experiências ligadas à vaga.",
        afirmacao: ["Você apresentou sua trajetória com foco na vaga."],
        tipo: "trocar",
        pontos: 2,
        proxima: 2,
      },
      {
        texto: "Inventar uma formação ou experiência profissional para parecer mais qualificado(a).",
        afirmacao: ["Você inventou informações sobre sua formação e experiência."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora percebe a falta de honestidade e encerra a entrevista. Você não foi contratado(a).",
      },
    ],
  },
  {
    caminho: "A",
    enunciado: "Por que quer trabalhar nesta empresa?",
    alternativas: [
      {
        texto: "Conectar seus objetivos e habilidades às responsabilidades da vaga.",
        afirmacao: ["Você conectou seus objetivos às responsabilidades da vaga."],
        tipo: "trocar",
        pontos: 2,
        proxima: 3,
      },
      {
        texto: "Destacar uma iniciativa da empresa que chamou sua atenção e explicar por que quer conhecê-la melhor.",
        afirmacao: ["Você destacou algo da empresa que despertou seu interesse."],
        tipo: "trocar",
        pontos: 1,
        proxima: 3,
      },
      {
        texto: "Dizer que não conhece a empresa e que aceitaria qualquer vaga, sem se importar com o trabalho.",
        afirmacao: ["Você demonstrou desinteresse pela empresa e pela função."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora não percebeu interesse ou compatibilidade com a vaga. Você não foi contratado(a).",
      },
    ],
  },
  {
    caminho: "B",
    enunciado: "Quais são seus pontos fortes?",
    alternativas: [
      {
        texto: "Contar um exemplo concreto e explicar o resultado que alcançou.",
        afirmacao: ["Você comprovou uma habilidade com um exemplo concreto."],
        tipo: "trocar",
        pontos: 2,
        proxima: 4,
      },
      {
        texto: "Citar uma habilidade que está desenvolvendo e explicar em que situação já a usou.",
        afirmacao: ["Você relacionou uma habilidade em desenvolvimento a uma experiência."],
        tipo: "trocar",
        pontos: 1,
        proxima: 4,
      },
      {
        texto: "Afirmar que é melhor do que os outros candidatos e se recusar a dar exemplos.",
        afirmacao: ["Você se recusou a demonstrar suas habilidades e desrespeitou os demais candidatos."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora encerra a entrevista após a resposta desrespeitosa. Você não foi contratado(a).",
      },
    ],
  },
  {
    caminho: "A",
    enunciado: "Como você trabalha em equipe?",
    alternativas: [
      {
        texto: "Dizer que fez sozinho o trabalho de toda a equipe.",
        afirmacao: ["Você tomou para si o mérito do trabalho de outras pessoas."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A falta de honestidade prejudica a confiança da equipe. Você não foi contratado(a) nesta seleção.",
      },
      {
        texto: "Explicar como dividiu tarefas e manteve a comunicação durante um trabalho em grupo.",
        afirmacao: ["Você explicou como colaborou e se comunicou em um trabalho em grupo."],
        tipo: "trocar",
        pontos: 1,
        proxima: 5,
      },
      {
        texto: "Descrever uma colaboração e explicar qual foi sua contribuição.",
        afirmacao: ["Você explicou sua contribuição em uma experiência de equipe."],
        tipo: "trocar",
        pontos: 2,
        proxima: 5,
      },
    ],
  },
  {
    caminho: "B",
    enunciado: "Conte sobre um desafio profissional.",
    alternativas: [
      {
        texto: "Contar sobre um desafio do dia a dia e a estratégia que usou para resolvê-lo.",
        afirmacao: ["Você contou sobre um desafio e a estratégia que usou para resolvê-lo."],
        tipo: "trocar",
        pontos: 1,
        proxima: 6,
      },
      {
        texto: "Culpar os colegas e afirmar que você nunca erra.",
        afirmacao: ["Você evitou assumir responsabilidade pelo desafio."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora procura alguém capaz de aprender com desafios. A entrevista termina sem contratação.",
      },
      {
        texto: "Explicar a situação, suas ações e o que aprendeu com o resultado.",
        afirmacao: ["Você relatou um desafio e mostrou o que aprendeu."],
        tipo: "trocar",
        pontos: 2,
        proxima: 6,
      },
    ],
  },
  {
    caminho: "A",
    enunciado: "O que você quer melhorar?",
    alternativas: [
      {
        texto: "Citar um ponto real e explicar o que está fazendo para melhorar.",
        afirmacao: ["Você demonstrou autoconhecimento e iniciativa para melhorar."],
        tipo: "trocar",
        pontos: 2,
        proxima: 7,
      },
      {
        texto: "Falar de uma competência que deseja aprimorar e de um passo para desenvolvê-la.",
        afirmacao: ["Você identificou uma competência que deseja aprimorar e como desenvolvê-la."],
        tipo: "trocar",
        pontos: 1,
        proxima: 7,
      },
      {
        texto: "Afirmar que não tem nada a desenvolver e se irritar com a pergunta.",
        afirmacao: ["Você rejeitou a oportunidade de refletir sobre seu desenvolvimento."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora não viu abertura para aprendizado e encerra a entrevista. Você não foi contratado(a).",
      },
    ],
  },
  {
    caminho: "B",
    enunciado: "Como resolveria um problema inesperado no trabalho?",
    alternativas: [
      {
        texto: "Confirmar as prioridades com a equipe antes de escolher uma solução.",
        afirmacao: ["Você demonstrou cuidado ao alinhar prioridades antes de agir."],
        tipo: "trocar",
        pontos: 1,
        proxima: 8,
      },
      {
        texto: "Explicar como entenderia o problema, buscaria opções e avaliaria resultados.",
        afirmacao: ["Você apresentou um processo claro para resolver problemas."],
        tipo: "trocar",
        pontos: 2,
        proxima: 8,
      },
      {
        texto: "Começar a agir sem entender o problema e ignorar a equipe.",
        afirmacao: ["Você decidiu agir sem entender o problema ou alinhar-se com a equipe."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora considera que agir sem avaliar o problema ou ouvir a equipe colocaria o trabalho em risco. Você não foi contratado(a).",
      },
    ],
  },
  {
    caminho: "A",
    enunciado: "Como lidaria com uma discordância na equipe?",
    alternativas: [
      {
        texto: "Apresentar seu ponto de vista e propor comparar as ideias com os objetivos do projeto.",
        afirmacao: ["Você propôs avaliar as ideias com respeito e foco nos objetivos."],
        tipo: "trocar",
        pontos: 1,
        proxima: 9,
      },
      {
        texto: "Ouvir a outra pessoa, expor seu ponto com respeito e buscar um acordo.",
        afirmacao: ["Você mostrou como lidaria com divergências de forma respeitosa."],
        tipo: "trocar",
        pontos: 2,
        proxima: 9,
      },
      {
        texto: "Insistir que sua opinião vale mais e se recusar a conversar.",
        afirmacao: ["Você se recusou a dialogar diante de uma divergência."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A falta de diálogo dificulta o trabalho em equipe. A recrutadora decide não seguir com sua candidatura.",
      },
    ],
  },
  {
    caminho: "B",
    enunciado: "A vaga exige uma ferramenta que você não conhece. O que faria?",
    alternativas: [
      {
        texto: "Contar sobre uma ferramenta parecida que já aprendeu a usar e como se adaptaria.",
        afirmacao: ["Você relacionou uma experiência anterior à disposição para aprender."],
        tipo: "trocar",
        pontos: 1,
        proxima: 10,
      },
      {
        texto: "Fingir que domina a ferramenta e inventar experiências.",
        afirmacao: ["Você inventou uma experiência profissional."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora percebe a inconsistência e encerra a conversa. Você não foi contratado(a).",
      },
      {
        texto: "Ser honesto e explicar como aprenderia a usar a ferramenta.",
        afirmacao: ["Você foi honesto e mostrou disposição para aprender."],
        tipo: "trocar",
        pontos: 2,
        proxima: 10,
      },
    ],
  },
  {
    caminho: "A",
    enunciado: "Como organiza várias tarefas com o mesmo prazo?",
    alternativas: [
      {
        texto: "Esconder atrasos até que alguém perceba que uma tarefa não foi feita.",
        afirmacao: ["Você escolheria esconder um atraso em vez de comunicá-lo."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A falta de comunicação pode comprometer o trabalho da equipe. Você não foi contratado(a) nesta seleção.",
      },
      {
        texto: "Definir prioridades, combinar prazos e comunicar qualquer impedimento.",
        afirmacao: ["Você explicou como prioriza tarefas e comunica prazos."],
        tipo: "trocar",
        pontos: 2,
        proxima: 11,
      },
      {
        texto: "Anotar as tarefas e confirmar com a equipe qual deve ser feita primeiro.",
        afirmacao: ["Você organizou as tarefas e alinhou prioridades com a equipe."],
        tipo: "trocar",
        pontos: 1,
        proxima: 11,
      },
    ],
  },
  {
    caminho: "B",
    enunciado: "Como reage a um feedback difícil?",
    alternativas: [
      {
        texto: "Ouvir, pedir exemplos e combinar ações para melhorar.",
        afirmacao: ["Você mostrou abertura para receber feedback e melhorar."],
        tipo: "trocar",
        pontos: 2,
        proxima: 12,
      },
      {
        texto: "Refletir sobre o feedback e pedir um tempo para pensar em como aplicá-lo.",
        afirmacao: ["Você se mostrou disposto a refletir sobre o feedback e aplicá-lo."],
        tipo: "trocar",
        pontos: 1,
        proxima: 12,
      },
      {
        texto: "Interromper a recrutadora e dizer que críticas são sempre injustas.",
        afirmacao: ["Você rejeitou qualquer possibilidade de aprender com feedback."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora não viu abertura para receber orientações. Sua candidatura não seguirá adiante.",
      },
    ],
  },
  {
    caminho: "A",
    enunciado: "O que você pode acrescentar à equipe?",
    alternativas: [
      {
        texto: "Dizer que a empresa deveria agradecer por você aceitar a vaga.",
        afirmacao: ["Você desrespeitou a equipe e a oportunidade."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora encerra a entrevista após a resposta desrespeitosa. Você não foi contratado(a).",
      },
      {
        texto: "Mencionar uma qualidade pessoal e explicar como ela pode ajudar no trabalho.",
        afirmacao: ["Você relacionou uma qualidade pessoal à contribuição no trabalho."],
        tipo: "trocar",
        pontos: 1,
        proxima: 13,
      },
      {
        texto: "Relacionar suas experiências às necessidades da equipe e ao que quer aprender.",
        afirmacao: ["Você explicou como pode contribuir e continuar aprendendo."],
        tipo: "trocar",
        pontos: 2,
        proxima: 13,
      },
    ],
  },
  {
    caminho: "B",
    enunciado: "Que dúvida você tem sobre a vaga?",
    alternativas: [
      {
        texto: "Perguntar como são os benefícios e o horário da vaga.",
        afirmacao: ["Você esclareceu condições práticas importantes da oportunidade."],
        tipo: "trocar",
        pontos: 1,
        proxima: 14,
      },
      {
        texto: "Perguntar como é o dia a dia da função e como o sucesso será avaliado.",
        afirmacao: ["Você fez perguntas relevantes sobre a função e as expectativas."],
        tipo: "trocar",
        pontos: 2,
        proxima: 14,
      },
      {
        texto: "Exigir uma promessa de promoção antes de ouvir os detalhes da função.",
        afirmacao: ["Você exigiu uma promoção antes de conhecer as responsabilidades da vaga."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora encerra a conversa porque você não demonstrou interesse em compreender a função. Você não foi contratado(a).",
      },
    ],
  },
  {
    caminho: "A",
    enunciado: "Como você encerra a entrevista?",
    alternativas: [
      {
        texto: "Agradecer pelo tempo, confirmar as próximas etapas e se despedir com cordialidade.",
        afirmacao: ["Você encerrou a entrevista com cordialidade e interesse."],
        tipo: "trocar",
        pontos: 2,
        proxima: 15,
      },
      {
        texto: "Confirmar como receberá o retorno e se despedir com cordialidade.",
        afirmacao: ["Você confirmou as próximas etapas e encerrou a conversa com cordialidade."],
        tipo: "trocar",
        pontos: 1,
        proxima: 15,
      },
      {
        texto: "Interromper a recrutadora e sair sem se despedir.",
        afirmacao: ["Você encerrou a entrevista de maneira desrespeitosa."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora encerra o processo após a despedida desrespeitosa. Você não foi contratado(a).",
      },
    ],
  },
  {
    caminho: "B",
    final: "conclusao",
    enunciado:
      "A recrutadora fecha o caderno e diz que a equipe retornará em breve com a decisão.",
    alternativas: [],
  },
  {
    caminho: "B",
    final: "conclusao",
    enunciado:
      "A recrutadora agradece a conversa e explica que a equipe entrará em contato com o resultado.",
    alternativas: [],
  },
];