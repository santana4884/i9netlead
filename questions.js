const questions = {
    "1": {
        "key": "nome",
        "title": "Olá, Bem-Vindo á i9Net!",
        "subtitle": "Qual seu nome?",
        "type": "text",
        "placeholder": "Digite seu nome",
        "next": "2"
    },
    "2": {
        "key": "bairro",
        "title": "Qual seu bairro?",
        "subtitle": "Isso nos ajuda a verificar a cobertura na sua área.",
        "type": "text",
        "placeholder": "Ex: Boa Viagem",
        "next": "3"
    },
    "3": {
        "key": "tipo_lead",
        "title": "Você já é cliente i9net?",
        "subtitle": "Selecione uma opção para continuarmos.",
        "type": "choice",
        "options": [
            {
                "text": "Já sou cliente",
                "value": "migracao",
                "next": "A4"
            },
            {
                "text": "Ainda não",
                "value": "novo",
                "next": "B4"
            }
        ]
    },
    "A4": {
        "key": "tempo_cliente",
        "title": "Há quanto tempo você utiliza nossa internet?",
        "subtitle": "Isso nos ajuda a entender seu histórico conosco.",
        "type": "choice",
        "options": [
            {
                "text": "Menos de 1 ano",
                "value": "menos_1_ano",
                "next": "A5"
            },
            {
                "text": "1 a 3 anos",
                "value": "1-3",
                "next": "A5"
            },
            {
                "text": "Mais de 3 anos",
                "value": "mais_3_anos",
                "next": "A5"
            }
        ]
    },
    "A5": {
        "key": "possui_fibra_cliente",
        "title": "Sua instalação atual já é Fibra Óptica?",
        "subtitle": "Vamos verificar sua tecnologia atual.",
        "type": "choice",
        "options": [
            {
                "text": "Sim, já uso fibra",
                "value": true,
                "next": "A6"
            },
            {
                "text": "Não, ainda é via cabo/rádio",
                "value": false,
                "next": "A7"
            }
        ]
    },
    "A6": {
        "key": "satisfacao_velocidade",
        "title": "Você está satisfeito com sua velocidade atual?",
        "subtitle": "Sua opinião é importante para nós.",
        "type": "choice",
        "options": [
            {
                "text": "Sim",
                "value": "satisfeito",
                "next": "A8"
            },
            {
                "text": "Às vezes fica lenta",
                "value": "lenta_as_vezes",
                "next": "A10"
            },
            {
                "text": "Não",
                "value": "insatisfeito",
                "next": "A11"
            }
        ]
    },
    "A7": {
        "key": "interesse_migracao_fibra",
        "title": "Seu bairro já está recebendo Fibra Óptica.",
        "subtitle": "Gostaria de fazer a migração?",
        "type": "choice",
        "options": [
            {
                "text": "Sim",
                "value": true,
                "next": "A8"
            },
            {
                "text": "Não agora",
                "value": false,
                "next": "PERFIL"
            }
        ]
    },
    "A8": {
        "key": "objetivo_migracao",
        "title": "Você deseja apenas migrar para Fibra ou aproveitar para aumentar sua velocidade?",
        "subtitle": "Temos ótimas ofertas de upgrade.",
        "type": "choice",
        "options": [
            {
                "text": "Apenas migrar",
                "value": "apenas_migrar",
                "next": "PERFIL"
            },
            {
                "text": "Quero um plano mais rápido",
                "value": "plano_rapido",
                "next": "PERFIL"
            }
        ]
    },
    "A10": {
        "key": "situacao_lentidao",
        "title": "Em quais situações sua internet costuma ficar lenta?",
        "subtitle": "Isso nos ajuda a diagnosticar o problema.",
        "type": "checkbox",
        "options": [
            "Assistindo filmes",
            "Jogando",
            "Muitas pessoas conectadas",
            "Home Office"
        ],
        "next": "PERFIL"
    },
    "A11": {
        "key": "problema_principal_cliente",
        "title": "Qual é o principal problema da sua internet?",
        "subtitle": "Seja específico para podermos ajudar melhor.",
        "type": "choice",
        "options": [
            {
                "text": "Cai com frequência",
                "value": "quedas",
                "next": "PERFIL"
            },
            {
                "text": "Muito lenta",
                "value": "lentidao",
                "next": "PERFIL"
            },
            {
                "text": "Wi-Fi ruim",
                "value": "wifi_ruim",
                "next": "PERFIL"
            },
            {
                "text": "Outro",
                "value": "outro",
                "next": "PERFIL"
            }
        ]
    },
    "B4": {
        "key": "possui_internet_novo",
        "title": "Você possui internet atualmente?",
        "subtitle": "Para entendermos seu cenário atual.",
        "type": "choice",
        "options": [
            {
                "text": "Sim, Fibra",
                "value": "sim_fibra",
                "next": "B5"
            },
            {
                "text": "Sim, Cabo/Rádio",
                "value": "sim_cabo_radio",
                "next": "B5"
            },
            {
                "text": "Não tenho internet",
                "value": "nao_tenho",
                "next": "B8"
            }
        ]
    },
    "B5": {
        "key": "operadora_atual",
        "title": "Qual operadora você utiliza?",
        "subtitle": "Conhecer a concorrência nos ajuda a melhorar.",
        "type": "choice",
        "options": [
            {
                "text": "Claro",
                "value": "claro",
                "next": "B6"
            },
            {
                "text": "Vivo",
                "value": "vivo",
                "next": "B6"
            },
            {
                "text": "Brisanet",
                "value": "brisanet",
                "next": "B6"
            },
            {
                "text": "Oi",
                "value": "oi",
                "next": "B6"
            },
            {
                "text": "Outra",
                "value": "outra",
                "next": "B6"
            }
        ]
    },
    "B6": {
        "key": "satisfacao_atual_novo",
        "title": "Você está satisfeito com sua internet atual?",
        "subtitle": "Seja sincero!",
        "type": "choice",
        "options": [
            {
                "text": "Sim",
                "value": "satisfeito",
                "next": "B7"
            },
            {
                "text": "Não",
                "value": "insatisfeito",
                "next": "B9"
            }
        ]
    },
    "B7": {
        "key": "motivo_troca",
        "title": "O que faria você trocar de operadora?",
        "subtitle": "Estamos curiosos para saber.",
        "type": "checkbox",
        "options": [
            "Mais velocidade",
            "Preço melhor",
            "Melhor atendimento",
            "Benefícios extras"
        ],
        "next": "PERFIL"
    },
    "B8": {
        "key": "tipo_imovel",
        "title": "Você está procurando internet para:",
        "subtitle": "Selecione o local de instalação.",
        "type": "choice",
        "options": [
            {
                "text": "Minha casa",
                "value": "casa",
                "next": "PERFIL"
            },
            {
                "text": "Meu comércio",
                "value": "comercio",
                "next": "PERFIL"
            },
            {
                "text": "Ambos",
                "value": "ambos",
                "next": "PERFIL"
            }
        ]
    },
    "B9": {
        "key": "motivo_insatisfacao_novo",
        "title": "Qual o principal motivo da insatisfação?",
        "subtitle": "Queremos oferecer uma experiência melhor.",
        "type": "checkbox",
        "options": [
            "Cai bastante",
            "Muito lenta",
            "Atendimento ruim",
            "Preço alto"
        ],
        "next": "PERFIL"
    },
    "PERFIL": {
        "key": "uso_familia",
        "title": "Como sua família utiliza a internet?",
        "subtitle": "Selecione todas as opções aplicáveis.",
        "type": "checkbox",
        "options": [
            "Netflix",
            "YouTube",
            "Jogos Online",
            "Home Office",
            "Estudos",
            "Redes Sociais",
            "Câmeras",
            "TV Box"
        ],
        "next": "P1"
    },
    "P1": {
        "key": "qtde_pessoas",
        "title": "Quantas pessoas utilizam essa internet?",
        "subtitle": "Para dimensionarmos o plano ideal.",
        "type": "choice",
        "options": [
            {
                "text": "1",
                "value": "1",
                "next": "P2"
            },
            {
                "text": "2",
                "value": "2",
                "next": "P2"
            },
            {
                "text": "3 a 4",
                "value": "3-4",
                "next": "P2"
            },
            {
                "text": "5 ou mais",
                "value": "5+",
                "next": "P2"
            }
        ]
    },
    "P2": {
        "key": "qtde_aparelhos",
        "title": "Quantos aparelhos costumam ficar conectados ao mesmo tempo?",
        "subtitle": "Celulares, TVs, computadores, etc.",
        "type": "choice",
        "options": [
            {
                "text": "Até 5",
                "value": "ate_5",
                "next": "P3"
            },
            {
                "text": "6 a 10",
                "value": "6_10",
                "next": "P3"
            },
            {
                "text": "Mais de 10",
                "value": "mais_10",
                "next": "P3"
            }
        ]
    },
    "P3": {
        "key": "possui_cameras_seguranca",
        "title": "Você possui câmeras de monitoramento?",
        "subtitle": "Câmeras consomem banda de upload.",
        "type": "choice",
        "options": [
            {
                "text": "Sim",
                "value": true,
                "next": "P4"
            },
            {
                "text": "Não",
                "value": false,
                "next": "P4"
            }
        ]
    },
    "P4": {
        "key": "cobertura_wifi",
        "title": "O Wi-Fi chega bem em todos os cômodos?",
        "subtitle": "A qualidade do sinal é fundamental.",
        "type": "choice",
        "options": [
            {
                "text": "Sim",
                "value": "sim",
                "next": "P6"
            },
            {
                "text": "Não",
                "value": "nao",
                "next": "P5"
            }
        ]
    },
    "P5": {
        "key": "interesse_melhorar_wifi",
        "title": "Você teria interesse em melhorar o alcance do Wi-Fi com um roteador mais potente ou Wi-Fi Mesh?",
        "subtitle": "Podemos incluir na sua proposta.",
        "type": "choice",
        "options": [
            {
                "text": "Sim",
                "value": true,
                "next": "P6"
            },
            {
                "text": "Não",
                "value": false,
                "next": "P6"
            }
        ]
    },
    "P6": {
        "key": "interesse_streaming",
        "title": "Tem interesse em incluir serviços de streaming no seu plano?",
        "subtitle": "Agregue mais entretenimento.",
        "type": "choice",
        "options": [
            {
                "text": "Sim",
                "value": true,
                "next": "P7"
            },
            {
                "text": "Não",
                "value": false,
                "next": "P8"
            }
        ]
    },
    "P7": {
        "key": "streamings",
        "title": "Quais serviços você gostaria?",
        "subtitle": "Selecione os de seu interesse.",
        "type": "checkbox",
        "options": [
            "Netflix",
            "HBO Max",
            "Globoplay",
            "Telecine",
            "Prime Video"
        ],
        "next": "P8"
    },
    "P8": {
        "key": "gasto_atual",
        "title": "Quanto você paga atualmente pela internet?",
        "subtitle": "Se não souber, pode ser um valor aproximado.",
        "type": "choice",
        "options": [
            {
                "text": "Até R$79",
                "value": "ate_79",
                "next": "P9"
            },
            {
                "text": "R$80 a R$99",
                "value": "80_99",
                "next": "P9"
            },
            {
                "text": "R$100 a R$129",
                "value": "100_129",
                "next": "P9"
            },
            {
                "text": "Acima de R$130",
                "value": "acima_130",
                "next": "P9"
            },
            {
                "text": "Não possuo internet",
                "value": "nao_possui",
                "next": "P9"
            }
        ]
    },
    "P9": {
        "key": "intencao_contato",
        "title": "Se nossa equipe entrar em contato hoje, qual sua intenção?",
        "subtitle": "Isso nos ajuda a priorizar o atendimento.",
        "type": "choice",
        "options": [
            {
                "text": "Quero agendar instalação",
                "value": "agendar",
                "next": "P11"
            },
            {
                "text": "Quero tirar dúvidas",
                "value": "duvidas",
                "next": "P10"
            },
            {
                "text": "Ainda estou pesquisando",
                "value": "pesquisando",
                "next": "P10"
            }
        ]
    },
    "P10": {
        "key": "duvida_principal",
        "title": "O que você ainda está avaliando?",
        "subtitle": "Nos diga como podemos ajudar.",
        "type": "checkbox",
        "options": [
            "Preço",
            "Velocidade",
            "Comparando operadoras",
            "Outro"
        ],
        "next": "P11"
    },
    "P11": {
        "key": "previsao_instalacao",
        "title": "Caso feche hoje, quando gostaria da instalação?",
        "subtitle": "Temos flexibilidade de agenda.",
        "type": "choice",
        "options": [
            {
                "text": "O quanto antes",
                "value": "urgente",
                "next": "P11a"
            },
            {
                "text": "Esta semana",
                "value": "esta_semana",
                "next": "P11a"
            },
            {
                "text": "Próxima semana",
                "value": "proxima_semana",
                "next": "P11a"
            },
            {
                "text": "Ainda não sei",
                "value": "nao_sei",
                "next": "P11a"
            }
        ]
    },
    "P11a": {
        "key": "telefone",
        "title": "Qual o seu número de telefone?",
        "subtitle": "Inclua o DDD. Usaremos este número para entrar em contato.",
        "type": "text",
        "placeholder": "(99) 99999-9999",
        "next": "P12"
    },
    "P12": {
        "key": "confirmar_whatsapp",
        "title": "Esse número também é seu WhatsApp?",
        "subtitle": "Para facilitar o contato.",
        "type": "choice",
        "options": [
            {
                "text": "Sim",
                "value": true,
                "next": "P14"
            },
            {
                "text": "Não",
                "value": false,
                "next": "P13"
            }
        ]
    },
    "P13": {
        "key": "outro_whatsapp",
        "title": "Qual é seu WhatsApp para contato?",
        "subtitle": "Inclua o DDD.",
        "type": "text",
        "placeholder": "(99) 99999-9999",
        "next": "P14"
    },
    "P14": {
        "key": "horario_contato",
        "title": "Qual o melhor horário para entrarmos em contato?",
        "subtitle": "Respeitamos o seu tempo.",
        "type": "choice",
        "options": [
            {
                "text": "Manhã",
                "value": "manha",
                "next": "FINAL"
            },
            {
                "text": "Tarde",
                "value": "tarde",
                "next": "FINAL"
            },
            {
                "text": "Noite",
                "value": "noite",
                "next": "FINAL"
            }
        ]
    },
    "FINAL": {
        "title": "Obrigado por responder!",
        "subtitle": "Nossa equipe analisará suas respostas para indicar o plano ideal e entrará em contato em breve."
    }
};