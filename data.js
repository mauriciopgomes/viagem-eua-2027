// ==================== TRIP DATA ====================
// Roteiro — Viagem EUA 2027
// NYC → LAX → Las Vegas → Zion → Bryce → Burley → Arlington → Olympic
// → Costa do Oregon → Redwood → San Francisco → Yosemite → Sequoia → LA
//
// Para REORDENAR dias: mova os objetos dentro do array `days`.
// initDays() recalcula automaticamente: número, data, dia da semana, dayPhotos e superchargers.

const days = [
    {
        "photo": "img/dia-01.jpg",
        "shortLoc": "NYC",
        "location": "New York, NY",
        "route": "Chegada + Midtown leve 🗽",
        "note": "Chegada no JFK às 07h. Dia tranquilo pra se adaptar — tudo a pé em Midtown.",
        "region": "ny",
        "items": [
            {
                "time": "07:00",
                "text": "✈️ Chegada no JFK — imigração + bagagem",
                "type": "drive"
            },
            {
                "time": "~09:00",
                "text": "🚕 Transporte JFK → Hotel (AirTrain + Subway E ~$11/pessoa, ~65 min · AirTrain + LIRR ~$14/pessoa, ~45 min · Uber ~$70, ~60 min)",
                "type": "drive"
            },
            {
                "time": "~10:00",
                "text": "🏨 Check-in no <strong>Marriott Marquis</strong> (1535 Broadway, Times Square)",
                "type": ""
            },
            {
                "time": "10:30",
                "text": "☕ Café da manhã perto do hotel",
                "type": "food"
            },
            {
                "time": "11:00",
                "text": "🎮 <strong>Nintendo NY</strong> (10 Rockefeller Plaza) — loja oficial, 2 andares de games! Entrada livre",
                "type": "highlight"
            },
            {
                "time": "12:15",
                "text": "⛪ <strong>St. Patrick's Cathedral</strong> (5th Ave com 50th St) — gratuita, linda por dentro",
                "type": ""
            },
            {
                "time": "12:30",
                "text": "🧸 <strong>FAO Schwarz</strong> (30 Rockefeller Plaza) — loja de brinquedos icônica",
                "type": ""
            },
            {
                "time": "12:45",
                "text": "🧱 <strong>LEGO Store</strong> (636 5th Ave) — maquetes gigantes de NY em LEGO",
                "type": ""
            },
            {
                "time": "13:15",
                "text": "🍕 Almoço — <strong>Joe's Pizza</strong> (clássica de NY!)",
                "type": "food"
            },
            {
                "time": "14:00",
                "text": "🚶 Passeio pela <strong>5th Avenue</strong> — Saks, Tiffany's, Apple Store (cubo de vidro!)",
                "type": ""
            },
            {
                "time": "15:00",
                "text": "📸 <strong>Rockefeller Center Plaza</strong> — pista de patinação, bandeiras",
                "type": ""
            },
            {
                "time": "15:30",
                "text": "🧊 <strong>Bryant Park</strong> — Winter Village no inverno (mercadinho, patinação)",
                "type": ""
            },
            {
                "time": "19:00",
                "text": "🍽️ Jantar — <strong>John's of Times Square</strong> (260 W 44th St) — pizza em forno de lenha desde 1929, tortas inteiras crocantes. O clássico de NY que todos voltam. ~$15-20/pessoa",
                "type": "food"
            },
            {
                "time": "20:30",
                "text": "🏨 Hotel — descanso (jet lag!)",
                "type": ""
            }
        ],
        "day": 1,
        "title": "Dia 1 — Qui, 21/01"
    },
    {
        "photo": "img/dia-02.jpg",
        "shortLoc": "NYC",
        "location": "New York, NY",
        "route": "Downtown + Brooklyn + Chelsea 🌉",
        "note": "Dia intenso! WTC, Brooklyn Bridge, DUMBO, SoHo, High Line, Hudson Yards.",
        "region": "ny",
        "items": [
            {
                "time": "08:00",
                "text": "☕ Café no hotel ou próximo",
                "type": ""
            },
            {
                "time": "09:00",
                "text": "👻 <strong>Ghostbusters Firehouse</strong> (14 North Moore St) — quartel real dos Caça-Fantasmas!",
                "type": ""
            },
            {
                "time": "09:20",
                "text": "🏛️ <strong>Wall Street + Charging Bull + Fearless Girl</strong>",
                "type": ""
            },
            {
                "time": "09:40",
                "text": "⛪ <strong>Oculus</strong> (WTC) — arquitetura de Calatrava impressionante",
                "type": "highlight"
            },
            {
                "time": "10:10",
                "text": "🕊️ <strong>9/11 Memorial</strong> — piscinas nos locais das torres. Gratuito",
                "type": "highlight"
            },
            {
                "time": "10:45",
                "text": "👔 <strong>7 World Trade Center</strong> — escritório Pearson Specter (Suits!)",
                "type": ""
            },
            {
                "time": "11:00",
                "text": "🌉 <strong>Brooklyn Bridge</strong> a pé — travessia ~30 min",
                "type": "highlight"
            },
            {
                "time": "11:30",
                "text": "📸 <strong>DUMBO</strong> — foto clássica na Washington St",
                "type": ""
            },
            {
                "time": "12:00",
                "text": "🌳 <strong>Brooklyn Bridge Park + Jane's Carousel</strong>",
                "type": ""
            },
            {
                "time": "12:30",
                "text": "🍕 Almoço — <strong>Juliana's Pizza</strong> ou <strong>Time Out Market</strong> (rooftop!)",
                "type": "food"
            },
            {
                "time": "14:00",
                "text": "🛍️ <strong>SoHo</strong> — lojas, arte de rua, cafés",
                "type": ""
            },
            {
                "time": "14:30",
                "text": "🏛️ <strong>Washington Square Park</strong> — arco icônico, Greenwich Village",
                "type": ""
            },
            {
                "time": "15:00",
                "text": "🏙️ <strong>Chelsea Market</strong> + 🌮 <strong>Los Tacos No.1</strong>",
                "type": "food"
            },
            {
                "time": "15:30",
                "text": "🌿 <strong>High Line</strong> — parque elevado num antigo trilho de trem",
                "type": "highlight"
            },
            {
                "time": "16:00",
                "text": "🏢 <strong>Pier 57</strong> (sede Google NY) + 🌴 <strong>Little Island</strong> (parque flutuante)",
                "type": ""
            },
            {
                "time": "16:30",
                "text": "🌇 <strong>Hudson Yards + The Vessel</strong>",
                "type": "highlight"
            },
            {
                "time": "17:30",
                "text": "🍽️ Jantar — <strong>Dallas BBQ</strong> (261 8th Ave, Chelsea) — churrasco americano com porções absurdas, ribs e onion rings. Fila garantida mas vale! ~$18-25/pessoa",
                "type": "food"
            },
            {
                "time": "19:00",
                "text": "🏨 Volta ao hotel",
                "type": ""
            }
        ],
        "day": 2,
        "title": "Dia 2 — Sex, 22/01"
    },
    {
        "photo": "img/dia-03.jpg",
        "shortLoc": "NYC",
        "location": "New York, NY",
        "route": "Central Park + Chinatown + Downtown 🌳",
        "note": "Norte → Sul! Central Park, depois desce: Chinatown, Little Italy, Katz's.",
        "region": "ny",
        "items": [
            {
                "time": "08:00",
                "text": "☕ Café — <strong>Levain Bakery</strong> (167 W 74th St) — cookies famosos!",
                "type": "food"
            },
            {
                "time": "09:00",
                "text": "🌳 <strong>Central Park</strong> — Strawberry Fields, Bethesda Fountain, Bow Bridge",
                "type": "highlight"
            },
            {
                "time": "11:00",
                "text": "🏨 <strong>The Plaza Hotel</strong> — hotel do Kevin em Esqueceram de Mim 2!",
                "type": ""
            },
            {
                "time": "11:30",
                "text": "🍔 Almoço — <strong>Shake Shack</strong> (Columbus Circle ou Midtown)",
                "type": "food"
            },
            {
                "time": "13:00",
                "text": "🏮 <strong>Chinatown</strong> — Canal St + Mott St, a maior dos EUA!",
                "type": "highlight"
            },
            {
                "time": "16:30",
                "text": "🍝 <strong>Little Italy</strong> — Mulberry St. Cannoli na <strong>Ferrara Bakery</strong> (desde 1892!)",
                "type": ""
            },
            {
                "time": "17:30",
                "text": "🍖 Jantar — <strong>Katz's Deli</strong> (205 E Houston St) — pastrami lendário!",
                "type": "food"
            },
            {
                "time": "19:00",
                "text": "🏨 Volta ao hotel",
                "type": ""
            }
        ],
        "day": 3,
        "title": "Dia 3 — Sab, 23/01"
    },
    {
        "photo": "img/dia-04.jpg",
        "shortLoc": "NYC",
        "location": "New York, NY",
        "route": "Mirante + Flatiron + Despedida 🏙️",
        "note": "Último dia em NY. Roosevelt Island, Summit, Grand Central, Flatiron.",
        "region": "ny",
        "items": [
            {
                "time": "08:30",
                "text": "☕ Café — <strong>Ess-a-Bagel</strong> (831 3rd Ave com 51st St)",
                "type": "food"
            },
            {
                "time": "09:15",
                "text": "🚡 <strong>Roosevelt Island Tramway</strong> (59th St com 2nd Ave) — bondinho aéreo! $2.90",
                "type": "highlight"
            },
            {
                "time": "10:15",
                "text": "🏙️ <strong>Summit One Vanderbilt</strong> (45 E 42nd St) — mirante imersivo de espelhos! ~1.5h. ~$45/adulto, ~$36/criança",
                "type": "highlight"
            },
            {
                "time": "12:00",
                "text": "🚶 <strong>Grand Central Terminal</strong> — teto estrelado, relógio de opala",
                "type": "highlight"
            },
            {
                "time": "12:30",
                "text": "🍝 Almoço — <strong>Eataly</strong> (200 5th Ave) — mercado italiano!",
                "type": "food"
            },
            {
                "time": "13:30",
                "text": "🏢 <strong>Flatiron Building</strong> (23rd St) — prédio triangular de 1902!",
                "type": ""
            },
            {
                "time": "14:00",
                "text": "🧙 <strong>Harry Potter Shop</strong> (935 Broadway) — butterbeer bar, varinhas, vassouras! Ao lado do Flatiron. Entrada livre",
                "type": "highlight"
            },
            {
                "time": "15:15",
                "text": "🏰 <strong>Disney Store</strong> (1540 Broadway, Times Square) — flagship de 2 andares! Balões gigantes do Mickey e Minnie, área interativa e produtos exclusivos. Entrada livre",
                "type": "highlight"
            },
            {
                "time": "16:15",
                "text": "🕐 Tempo livre — descansar no hotel ou última exploração",
                "type": ""
            },
            {
                "time": "18:00",
                "text": "🧳 Volta ao hotel — arrumar malas",
                "type": ""
            },
            {
                "time": "19:00",
                "text": "🍽️ Jantar — <strong>Ellen's Stardust Diner</strong> (1650 Broadway, Times Square) — diner temático anos 50 com garçons que cantam ao vivo, clássico para crianças! Burgers, milkshakes e espetáculo. ~$20-25/pessoa",
                "type": "food"
            },
            {
                "time": "21:00",
                "text": "🏨 Hotel — dormir cedo (voo amanhã!)",
                "type": ""
            }
        ],
        "day": 4,
        "title": "Dia 4 — Dom, 24/01"
    },
    {
        "photo": "img/activities/welcome_to_las_vegas.jpg",
        "shortLoc": "Vegas",
        "location": "New York → LAX → Las Vegas",
        "route": "Voo e primeira noite em Las Vegas ✈️",
        "note": "Horários de voo locais. Depois de retirar o Tesla, seguir pela I-15. Não marcar jantar ou passeio com hora fixa em Vegas.",
        "region": "nv",
        "items": [
            {
                "time": "05:40",
                "text": "☕ Café no hotel e check-out em Nova York",
                "type": "food"
            },
            {
                "time": "06:40",
                "text": "🚕 Times Square → JFK; deixar margem para despachar as malas",
                "type": "drive"
            },
            {
                "time": "09:10",
                "text": "✈️ Voo JFK → Los Angeles",
                "type": "drive"
            },
            {
                "time": "12:30",
                "text": "✈️ Chegada prevista ao <strong>LAX</strong> (hora local)",
                "type": "drive"
            },
            {
                "time": "~14:30",
                "text": "🚗 Depois das malas, retirar o <strong>Tesla Model Y</strong> (ou equivalente). Conferir a bateria e inserir o hotel de Las Vegas no navegador antes de pegar a I-15",
                "type": "drive"
            },
            {
                "time": "~17:00",
                "text": "⚡ <strong>Supercharger Barstow</strong>, se indicado pelo Tesla. Aproveitar a recarga para banheiro, lanche e uma pausa",
                "type": "charge"
            },
            {
                "time": "~20:30",
                "text": "🏨 Check-in em <strong>Las Vegas</strong> — primeira de quatro noites. Jantar perto do hotel apenas se ainda tiver disposição",
                "type": ""
            }
        ],
        "chargeStops": [
            {
                "name": "Barstow, CA",
                "leg": "New York → LAX → Las Vegas",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/las_vegas_strip_night.jpg",
        "shortLoc": "Vegas",
        "location": "Las Vegas — dia livre",
        "route": "Descanso e Strip sem pressa 🎰",
        "note": "Dia para recuperar do voo e da estrada. Não precisa tirar o carro do hotel.",
        "region": "nv",
        "items": [
            {
                "time": "~09:30",
                "text": "☕ Café sem pressa",
                "type": "food"
            },
            {
                "time": "~10:30",
                "text": "🛌 Manhã livre no hotel para descansar do voo e da estrada",
                "type": ""
            },
            {
                "time": "~12:30",
                "text": "🍽️ Almoço perto da hospedagem",
                "type": "food"
            },
            {
                "time": "~16:00",
                "text": "🚶 <strong>Las Vegas Strip</strong> a pé: escolher só um trecho, do calçadão do LINQ até as fontes, sem atravessar toda a avenida",
                "type": ""
            },
            {
                "time": "~17:30",
                "text": "⛲ <strong>Bellagio Fountains</strong> — show gratuito de água e luz na Strip. Conferir a sessão no dia; vento forte pode cancelar",
                "type": "highlight",
                "stateIndex": 5
            },
            {
                "time": "~19:00",
                "text": "🍽️ Jantar sem reserva ou volta ao hotel se o cansaço bater",
                "type": "food",
                "stateIndex": 4
            }
        ]
    },
    {
        "photo": "img/activities/badwater_basin.jpg",
        "shortLoc": "Vegas",
        "location": "Las Vegas → Death Valley → Las Vegas (opcional)",
        "route": "Death Valley ou mais um dia livre 🏜️",
        "note": "Fazer o bate-volta apenas se estrada, clima e recarga permitirem; em caso contrário, ficar em Vegas.",
        "region": "nv",
        "items": [
            {
                "time": "~07:15",
                "text": "🥪 Se escolher o bate-volta: café cedo e mochila com água, almoço e corta-vento",
                "type": "food"
            },
            {
                "time": "~08:00",
                "text": "🚗 Se for a <strong>Death Valley</strong>, sair de Vegas pela NV-160 com margem de bateria para o retorno",
                "type": "drive",
                "stateIndex": 2
            },
            {
                "time": "~09:10",
                "text": "⚡ <strong>Pahrump</strong> — validar a recarga e a autonomia de ida e volta antes de seguir para o parque",
                "type": "charge",
                "stateIndex": 1
            },
            {
                "time": "~10:45",
                "text": "🏜️ <strong>Zabriskie Point</strong> — subida curta do estacionamento até o mirante das montanhas listradas",
                "type": "highlight"
            },
            {
                "time": "~11:45",
                "text": "🧂 <strong>Badwater Basin</strong> — salinas a 86 m abaixo do nível do mar. Caminhada curta, só com acesso liberado",
                "type": "highlight",
                "stateIndex": 6
            },
            {
                "time": "~12:45",
                "text": "🥪 Almoço de mochila antes de sair da área de Furnace Creek",
                "type": "food",
                "stateIndex": 7
            },
            {
                "time": "~13:30",
                "text": "🎨 <strong>Artist's Palette</strong> — parada extra nas colinas coloridas só se Artist's Drive estiver aberta e der tempo",
                "type": "",
                "stateIndex": 8
            },
            {
                "time": "~14:30",
                "text": "🚗 Começar a volta para Vegas com luz. Recarregar novamente em Pahrump se o navegador indicar",
                "type": "drive",
                "stateIndex": 4
            },
            {
                "time": "~19:00",
                "text": "🍽️ Jantar casual em Vegas; <strong>Raising Cane's</strong> é uma opção rápida",
                "type": "food",
                "stateIndex": 5
            }
        ],
        "tips": [
            "🛣️ Conferir a CA-190, Badwater Road e Artist's Drive no NPS antes de sair; chuvas podem fechar acessos mesmo no inverno.",
            "⚡ Não contar com recarga rápida dentro de Death Valley. Se não houver margem para voltar, ficar em Vegas."
        ],
        "chargeStops": [
            {
                "name": "Pahrump, NV",
                "leg": "Las Vegas → Death Valley → Las Vegas (opcional)",
                "critical": true,
                "note": "⚠️ Bate-volta opcional: conferir autonomia de ida e volta antes de entrar no parque."
            }
        ]
    },
    {
        "photo": "img/activities/valley_of_fire.jpg",
        "shortLoc": "Vegas",
        "location": "Las Vegas — Vegas ou Valley of Fire",
        "route": "Um passeio de carro no máximo 🔥",
        "note": "Se já foi a Death Valley, ficar em Vegas. Caso contrário, avaliar Valley of Fire. Mt. Charleston não faz parte da programação-base.",
        "region": "nv",
        "items": [
            {
                "time": "~09:00",
                "text": "☕ Café com calma",
                "type": "food"
            },
            {
                "time": "~10:00",
                "text": "🎰 Opção 1 — dia livre em Vegas. Se fez Death Valley, manter o carro parado: descansar ou passear a pé pela Strip",
                "type": ""
            },
            {
                "time": "~10:00",
                "text": "🚗 Opção 2 — <strong>Valley of Fire</strong>, só se não fez Death Valley. Sair pela I-15 e conferir qual entrada está aberta",
                "type": "drive"
            },
            {
                "time": "~11:30",
                "text": "🔥 Só no bate-volta: <strong>Elephant Rock</strong> — formação de arenito perto da entrada leste; usar a área de estacionamento sinalizada",
                "type": "",
                "stateIndex": 6
            },
            {
                "time": "~12:30",
                "text": "🥪 Almoço em Vegas ou piquenique no parque; levar água e lanche se for de carro",
                "type": "food",
                "stateIndex": 3
            },
            {
                "time": "~13:30",
                "text": "🥾 Só no bate-volta: escolher <strong>Fire Wave</strong> OU <strong>White Domes</strong>, conforme acessos e disposição. Voltar a Vegas ainda com luz",
                "type": "",
                "stateIndex": 4
            },
            {
                "time": "~19:30",
                "text": "🧳 Última noite em Vegas; deixar as malas prontas para Springdale",
                "type": "",
                "stateIndex": 5
            }
        ]
    },
    {
        "photo": "img/activities/watchman_trail.jpg",
        "shortLoc": "Zion",
        "location": "Las Vegas → Springdale (Zion)",
        "route": "Chegada a Springdale 🏞️",
        "note": "Utah está uma hora à frente de Nevada. Os horários de chegada são locais.",
        "region": "ut",
        "items": [
            {
                "time": "~08:30",
                "text": "☕ Café e check-out em Las Vegas",
                "type": "food"
            },
            {
                "time": "~09:30",
                "text": "🚗 Sair de Vegas (hora de Nevada) pela I-15; atravessar o Virgin River Gorge no Arizona antes de entrar em Utah",
                "type": "drive"
            },
            {
                "time": "~12:30",
                "text": "⚡ <strong>St. George</strong> (hora de Utah) — pausa para almoço e recarga se necessário, antes da UT-9",
                "type": "charge"
            },
            {
                "time": "~15:00",
                "text": "🏨 Check-in em <strong>Springdale</strong> — duas noites",
                "type": ""
            },
            {
                "time": "~16:00",
                "text": "🚶 Se sobrar luz, caminhar um trecho plano da <strong>Pa'rus Trail</strong> junto ao Virgin River. Se chegar tarde, só dar uma volta pelo centrinho",
                "type": ""
            },
            {
                "time": "~18:30",
                "text": "🍽️ Jantar sugerido: <strong>Oscar's Cafe</strong>, mexicano casual em Springdale. Conferir o horário de inverno",
                "type": "food"
            }
        ],
        "chargeStops": [
            {
                "name": "St. George, UT",
                "leg": "Las Vegas → Springdale (Zion)",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/canyon_overlook.jpg",
        "shortLoc": "Zion",
        "location": "Zion National Park",
        "route": "Um dia inteiro em Zion 🌄",
        "note": "Conferir a operação do shuttle e o acesso pela Scenic Drive. Trilhas podem ter gelo.",
        "region": "ut",
        "items": [
            {
                "time": "~08:00",
                "text": "☕ Café em Springdale",
                "type": "food"
            },
            {
                "time": "~09:00",
                "text": "ℹ️ Conferir acesso à Zion Canyon Scenic Drive. Se o shuttle estiver operando, pegar no Visitor Center até Temple of Sinawava; sem shuttle, confirmar acesso e estacionamento",
                "type": ""
            },
            {
                "time": "~10:00",
                "text": "🥾 <strong>Riverside Walk</strong> — cerca de 3,5 km ida e volta junto ao rio, até a entrada dos Narrows. Voltar pelo mesmo caminho; sem entrar na água",
                "type": "highlight"
            },
            {
                "time": "~12:30",
                "text": "🍽️ Piquenique se o tempo estiver bom ou almoço no <strong>Zion Canyon Brew Pub</strong>, perto da entrada",
                "type": "food"
            },
            {
                "time": "~14:00",
                "text": "🏞️ <strong>Watchman Trail</strong> (opcional) — subida ao mirante de Springdale, cerca de 5 km ida e volta. Pular se houver gelo ou se preferir descansar",
                "type": ""
            },
            {
                "time": "~18:00",
                "text": "🛌 Jantar perto do hotel e segunda noite em Springdale, sem trocar de base",
                "type": ""
            }
        ]
    },
    {
        "photo": "img/activities/bryce_canyon.jpg",
        "shortLoc": "Bryce",
        "location": "Springdale → Bryce Canyon",
        "route": "Mirantes do anfiteatro de Bryce 🏔️",
        "note": "Conferir a UT-9, as condições de neve e os mirantes abertos; trilha abaixo da borda não é necessária.",
        "region": "ut",
        "items": [
            {
                "time": "~08:30",
                "text": "☕ Café e check-out em Springdale",
                "type": "food"
            },
            {
                "time": "~09:30",
                "text": "🚗 Seguir pela UT-9 e pelo túnel Zion–Mount Carmel se estiverem abertos; daí pegar a US-89 e a UT-12",
                "type": "drive"
            },
            {
                "time": "~11:30",
                "text": "📸 <strong>Red Canyon</strong> — já no caminho pela UT-12, foto dos arcos de arenito só se houver recuo seguro e tempo",
                "type": "",
                "stateIndex": 6
            },
            {
                "time": "~12:30",
                "text": "🍽️ Almoço simples ou lanche antes dos mirantes; não depender de restaurantes sazonais do parque",
                "type": "food",
                "stateIndex": 2
            },
            {
                "time": "~13:30",
                "text": "🏔️ <strong>Sunset Point</strong> — vista de cima do anfiteatro e das agulhas de rocha. Ficar na borda se houver gelo",
                "type": "",
                "stateIndex": 3
            },
            {
                "time": "~14:15",
                "text": "📸 <strong>Sunrise Point</strong> — segundo ângulo do anfiteatro. Só ligar os mirantes a pé se esse trecho da Rim Trail estiver em boas condições",
                "type": "",
                "stateIndex": 7
            },
            {
                "time": "~16:00",
                "text": "🏨 Check-in em <strong>Bryce Canyon City</strong> ou <strong>Tropic</strong>; jantar cedo e, se o céu estiver limpo, olhar as estrelas perto da base",
                "type": "",
                "stateIndex": 4
            },
            {
                "time": "~19:30",
                "text": "🧳 Arrumar as malas e conferir o tempo para a saída cedo rumo a Idaho",
                "type": "",
                "stateIndex": 5
            }
        ]
    },
    {
        "photo": "img/activities/bryce_canyon.jpg",
        "shortLoc": "Burley",
        "location": "Bryce Canyon → Burley, Idaho",
        "route": "Subida ao noroeste — 1 de 3 🚗",
        "note": "Cerca de 7h45 ao volante, fora pausas, recarga e clima. Não há passeios planejados neste trecho.",
        "region": "ut",
        "items": [
            {
                "time": "~07:00",
                "text": "☕ Café, check-out e checagem da I-15 e I-84 antes de sair",
                "type": "food"
            },
            {
                "time": "~07:45",
                "text": "🚗 Voltar à US-89 e entrar na I-15 rumo ao norte; atravessar a região metropolitana de Salt Lake sem ir ao centro",
                "type": "drive"
            },
            {
                "time": "~11:30",
                "text": "⚡ Janela para a primeira recarga; usar a estação mais conveniente na I-15 conforme o navegador, sem precisar parar em Salt Lake City",
                "type": "charge"
            },
            {
                "time": "~12:15",
                "text": "🥪 Almoço e pausa antes da divisa com Idaho; combinar com a recarga se possível",
                "type": "food"
            },
            {
                "time": "~14:00",
                "text": "🚗 Seguir pela I-84 até <strong>Burley</strong>. Se o frio reduzir a autonomia, programar outra recarga sem esperar a bateria baixar demais",
                "type": "drive"
            },
            {
                "time": "~17:30",
                "text": "🏨 Check-in em Burley, jantar perto do hotel e preparar a carga para a I-84 no dia seguinte",
                "type": ""
            }
        ],
        "chargeStops": [
            {
                "name": "Salt Lake City, UT",
                "leg": "Bryce Canyon → Burley, Idaho",
                "critical": false
            },
            {
                "name": "Burley, ID",
                "leg": "Bryce Canyon → Burley, Idaho",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/boise_river.jpg",
        "shortLoc": "Arlington",
        "location": "Burley → Arlington, Oregon",
        "route": "I-84 e Blue Mountains — 2 de 3 🚗",
        "note": "Cerca de 7h45 ao volante, fora pausas, recarga e clima. Conferir Blue Mountains no TripCheck antes de sair.",
        "region": "pnw",
        "items": [
            {
                "time": "~07:00",
                "text": "☕ Café e check-out em Burley (hora de Idaho). Conferir vento, neve e eventuais bloqueios na I-84",
                "type": "food"
            },
            {
                "time": "~07:45",
                "text": "🚗 Pegar a I-84 pelo corredor de Boise e Ontario; sem desvio para Twin Falls",
                "type": "drive"
            },
            {
                "time": "~12:00",
                "text": "⚡ Checar recarga em <strong>Baker City</strong> (hora do Pacífico) antes das Blue Mountains. Se o navegador indicar, carregar mais cedo na I-84",
                "type": "charge"
            },
            {
                "time": "~12:30",
                "text": "🥪 Almoço e pausa, de preferência junto à recarga, sem sair da I-84",
                "type": "food"
            },
            {
                "time": "~14:30",
                "text": "🚗 Passar por <strong>Pendleton</strong>; pausa curta ou recarga se precisar. Continuar pela I-84 até Arlington",
                "type": "drive"
            },
            {
                "time": "~16:30",
                "text": "🏨 Check-in em Arlington (hora do Pacífico). Levar comida como reserva para não depender de chegar com restaurante aberto",
                "type": ""
            }
        ],
        "chargeStops": [
            {
                "name": "Baker City, OR",
                "leg": "Burley → Arlington, Oregon",
                "critical": false
            },
            {
                "name": "Pendleton, OR",
                "leg": "Burley → Arlington, Oregon",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/columbia_river_gorge.jpg",
        "shortLoc": "Olympic",
        "location": "Arlington → Forks, Washington",
        "route": "Columbia River Gorge e chegada a Olympic — 3 de 3 🌲",
        "note": "Cerca de 7h50 ao volante. Chegar e descansar; o parque fica para os três dias seguintes.",
        "region": "pnw",
        "items": [
            {
                "time": "~07:00",
                "text": "☕ Café e check-out em Arlington",
                "type": "food"
            },
            {
                "time": "~07:45",
                "text": "🚗 I-84 pelo <strong>Columbia River Gorge</strong>. A vista do rio é da estrada; seguir pela I-205 e I-5 sem parada turística",
                "type": "drive"
            },
            {
                "time": "~10:45",
                "text": "⚡ Janela de recarga entre <strong>Hood River</strong> e <strong>Centralia</strong>; confirmar no Tesla. Reavaliar a carga em Aberdeen para o trecho até Forks",
                "type": "charge"
            },
            {
                "time": "~12:30",
                "text": "🥪 Pausa para almoço e descanso no corredor da I-5/US-12, conforme a recarga e o andamento",
                "type": "food"
            },
            {
                "time": "~14:00",
                "text": "🚗 US-12 até Aberdeen, depois US-101 rumo a <strong>Forks</strong>. Sem desvio para Olympia",
                "type": "drive"
            },
            {
                "time": "~17:30",
                "text": "🏨 Check-in em Forks — quatro noites. Se estiver aberto, jantar no Pacific Pizza & Pasta; sem passeio na chegada",
                "type": ""
            }
        ],
        "chargeStops": [
            {
                "name": "Hood River, OR",
                "leg": "Arlington → Forks, Washington",
                "critical": false
            },
            {
                "name": "Centralia, WA",
                "leg": "Arlington → Forks, Washington",
                "critical": false
            },
            {
                "name": "Aberdeen, WA",
                "leg": "Arlington → Forks, Washington",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/hoh_rain_forest.jpg",
        "shortLoc": "Olympic",
        "location": "Olympic National Park — floresta",
        "route": "Hoh Rain Forest, se a estrada estiver aberta 🌿",
        "note": "Trocar este dia com o da costa ou com o dia livre se o clima exigir.",
        "region": "pnw",
        "items": [
            {
                "time": "~08:00",
                "text": "☕ Café em Forks",
                "type": "food"
            },
            {
                "time": "~08:45",
                "text": "🚗 <strong>Hoh Rain Forest</strong>: checar Upper Hoh Road antes de sair. Reservar cerca de uma hora de viagem até o início das trilhas",
                "type": ""
            },
            {
                "time": "~09:45",
                "text": "🌿 <strong>Hall of Mosses</strong> — volta de 1,3 km por árvores cobertas de musgo. Separar uns 45 min para caminhar e fotografar sem pressa",
                "type": ""
            },
            {
                "time": "~10:45",
                "text": "🌲 <strong>Spruce Nature Trail</strong> (opcional) — volta de 1,9 km, passando por árvores antigas e pelo Hoh River. Pular se estiver chovendo forte",
                "type": "",
                "stateIndex": 6
            },
            {
                "time": "~12:30",
                "text": "🥪 Piquenique de mochila ou voltar para almoçar em Forks",
                "type": "food",
                "stateIndex": 3
            },
            {
                "time": "~13:30",
                "text": "💧 Plano B, só se não for ao Hoh: <strong>Marymere Falls</strong>, saindo de Lake Crescent pela trilha de cerca de 3 km ida e volta, se estiver aberta",
                "type": "",
                "stateIndex": 4
            },
            {
                "time": "~16:30",
                "text": "🛌 Voltar a Forks com luz e trocar as roupas molhadas. Noite livre",
                "type": "",
                "stateIndex": 5
            }
        ]
    },
    {
        "photo": "img/activities/ruby_beach.jpg",
        "shortLoc": "Olympic",
        "location": "Olympic National Park — costa",
        "route": "Ruby Beach ou Rialto Beach 🌊",
        "note": "Escolher uma praia como prioridade e usar a segunda apenas se maré, clima e luz permitirem.",
        "region": "pnw",
        "items": [
            {
                "time": "~08:30",
                "text": "☕ Café e checagem das marés e do aviso de ondas. A janela segura vale mais que o horário sugerido",
                "type": "food"
            },
            {
                "time": "~10:00",
                "text": "🌊 Praia principal sugerida: <strong>Ruby Beach</strong>. Descer do estacionamento para ver as formações rochosas; com ressaca, ficar no alto",
                "type": ""
            },
            {
                "time": "~12:30",
                "text": "🥪 Almoço ou piquenique conforme o clima",
                "type": "food"
            },
            {
                "time": "~14:30",
                "text": "📸 <strong>Rialto Beach</strong> — alternativa a Ruby Beach ou segunda parada se sobrar luz e a maré estiver boa. Fotografar os troncos e rochedos sem se aproximar das ondas",
                "type": ""
            },
            {
                "time": "~17:00",
                "text": "🛌 Voltar a Forks antes de escurecer e manter o dia seguinte livre",
                "type": ""
            }
        ]
    },
    {
        "photo": "img/activities/lake_crescent.jpg",
        "shortLoc": "Olympic",
        "location": "Forks / Olympic — dia livre",
        "route": "Dia extra para descanso ou tempo ruim ☕",
        "note": "Sem deslocamento obrigatório. Usar a folga para reorganizar os passeios de floresta e costa, se preciso.",
        "region": "pnw",
        "items": [
            {
                "time": "~09:30",
                "text": "☕ Café sem pressa em Forks",
                "type": "food"
            },
            {
                "time": "~10:30",
                "text": "🛌 Descanso ou tempo livre perto do hotel",
                "type": ""
            },
            {
                "time": "~12:30",
                "text": "🍽️ Almoço sem horário fixo",
                "type": "food"
            },
            {
                "time": "~14:00",
                "text": "🌲 Só se quiser sair: parada curta à margem de <strong>Lake Crescent</strong> (Barnes Point), ou recuperar um passeio que o clima impediu, sem encaixar os dois",
                "type": ""
            },
            {
                "time": "~19:00",
                "text": "🧳 Preparar a saída para a costa do Oregon",
                "type": ""
            }
        ]
    },
    {
        "photo": "img/activities/astoria.jpg",
        "shortLoc": "Cannon Beach",
        "location": "Forks → Astoria → Cannon Beach",
        "route": "De Olympic à costa do Oregon 🌊",
        "note": "Astoria é uma pausa curta, não um segundo roteiro completo.",
        "region": "pnw",
        "items": [
            {
                "time": "~07:45",
                "text": "☕ Café e check-out em Forks",
                "type": "food"
            },
            {
                "time": "~08:30",
                "text": "🚗 Descer pela US-101 costeira; cruzar o Columbia pela <strong>Astoria-Megler Bridge</strong> para entrar no Oregon",
                "type": "drive"
            },
            {
                "time": "~10:30",
                "text": "⚡ <strong>Aberdeen</strong> para uma pausa e recarga se indicada pelo navegador",
                "type": "charge"
            },
            {
                "time": "~13:00",
                "text": "🍽️ Almoço em <strong>Astoria</strong> perto do rio; se estiver seco, dar uma volta pelo Riverwalk junto aos antigos píeres",
                "type": "food"
            },
            {
                "time": "~14:30",
                "text": "🚗 Seguir pela US-101 via Seaside até <strong>Cannon Beach</strong>, a próxima base por duas noites",
                "type": "drive"
            },
            {
                "time": "~15:30",
                "text": "🏨 Check-in. Se tiver luz e não estiver ventando demais, caminhar na praia perto do hotel; o passeio principal fica para amanhã",
                "type": ""
            }
        ],
        "chargeStops": [
            {
                "name": "Aberdeen, WA",
                "leg": "Forks → Astoria → Cannon Beach",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/haystack_rock.jpg",
        "shortLoc": "Cannon Beach",
        "location": "Cannon Beach — dia livre",
        "route": "Praia, centrinho e descanso 🏖️",
        "note": "Dia sem deslocamento obrigatório. Ecola State Park é opcional, conforme acesso e vontade.",
        "region": "pnw",
        "items": [
            {
                "time": "~09:00",
                "text": "☕ Café no centrinho",
                "type": "food"
            },
            {
                "time": "~10:00",
                "text": "🏖️ <strong>Haystack Rock</strong> — caminhar pela areia para fotografar o rochedo. Se quiser ver as poças de maré, ajustar o passeio à maré baixa sem subir nas rochas",
                "type": ""
            },
            {
                "time": "~12:30",
                "text": "🍽️ Almoço sugerido: <strong>Ecola Seafood Restaurant & Market</strong>, para peixe ou sopa de mariscos, se aberto",
                "type": "food"
            },
            {
                "time": "~14:30",
                "text": "🌲 Opcional: <strong>Ecola State Park</strong>, se aberto, para ver a costa do mirante de Ecola Point. Não precisa descer até a praia",
                "type": ""
            },
            {
                "time": "~18:30",
                "text": "🛌 Descanso na mesma hospedagem",
                "type": ""
            }
        ]
    },
    {
        "photo": "img/activities/heceta_head.jpg",
        "shortLoc": "Coos Bay",
        "location": "Cannon Beach → Coos Bay",
        "route": "Costa central do Oregon 🌊",
        "note": "Escolher Heceta Head ou Cape Perpetua como parada principal; não é preciso encaixar os dois.",
        "region": "pnw",
        "items": [
            {
                "time": "~08:00",
                "text": "☕ Café e check-out",
                "type": "food"
            },
            {
                "time": "~08:45",
                "text": "🚗 Descer pela US-101 costeira via Tillamook; não é preciso parar em cada mirante",
                "type": "drive"
            },
            {
                "time": "~11:00",
                "text": "⚡ <strong>Supercharger Lincoln City</strong> se o navegador indicar; caso contrário, reavaliar na chegada a Coos Bay",
                "type": "charge"
            },
            {
                "time": "~12:30",
                "text": "🥪 Almoço em <strong>Newport</strong>, antes do trecho de mirantes. Se sobrar tempo, comer perto da baía",
                "type": "food"
            },
            {
                "time": "~14:00",
                "text": "🌅 Opção 1 — <strong>Heceta Head</strong>: se aberto e sem chuva forte, caminhar cerca de 800 m de subida até o farol (ida)",
                "type": ""
            },
            {
                "time": "~14:00",
                "text": "🌊 Opção 2 — <strong>Cape Perpetua</strong>: parar no centro de visitantes ou em um mirante sinalizado. Escolher no lugar de Heceta, não somar os dois",
                "type": "",
                "stateIndex": 6
            },
            {
                "time": "~17:00",
                "text": "🏨 Check-in em <strong>Coos Bay</strong>; pausa e jantar perto do hotel depois da US-101",
                "type": "",
                "stateIndex": 5
            }
        ],
        "chargeStops": [
            {
                "name": "Lincoln City, OR",
                "leg": "Cannon Beach → Coos Bay",
                "critical": false
            },
            {
                "name": "Coos Bay, OR",
                "leg": "Cannon Beach → Coos Bay",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/samuel_boardman.jpg",
        "shortLoc": "Crescent City",
        "location": "Coos Bay → Crescent City",
        "route": "Costa sul do Oregon e chegada à Califórnia 🌊",
        "note": "Escolher só um mirante do corredor Samuel H. Boardman se o tempo estiver apertado.",
        "region": "pnw",
        "items": [
            {
                "time": "~08:15",
                "text": "☕ Café e check-out em Coos Bay",
                "type": "food"
            },
            {
                "time": "~09:30",
                "text": "🚗 <strong>Face Rock State Scenic Viewpoint</strong>, em Bandon: parada curta para fotografar a praia sem descer à areia, se houver tempo",
                "type": "drive"
            },
            {
                "time": "~12:00",
                "text": "🥪 Pausa para almoço em <strong>Gold Beach</strong>; comprar água antes do trecho de mirantes",
                "type": "food"
            },
            {
                "time": "~13:30",
                "text": "🌊 <strong>Natural Bridges</strong>, no corredor Samuel H. Boardman: fotografar os arcos do mirante sinalizado, sem descer por atalhos nos penhascos. Se o acesso estiver ruim, seguir viagem",
                "type": ""
            },
            {
                "time": "~14:45",
                "text": "🚗 Passar por Brookings e cruzar a divisa da Califórnia na US-101. Oregon e Califórnia têm a mesma hora neste trecho",
                "type": "drive"
            },
            {
                "time": "~16:00",
                "text": "🏨 Check-in em <strong>Crescent City</strong>; se ainda houver luz, ver o Battery Point Lighthouse da margem. Não tentar cruzar a passagem na maré subindo",
                "type": ""
            }
        ]
    },
    {
        "photo": "img/activities/stout_memorial_grove.jpg",
        "shortLoc": "Redwood",
        "location": "Crescent City → Redwood → Eureka / Arcata",
        "route": "Sequoias costeiras sem pressa 🌲",
        "note": "Prioridade em Jedediah Smith. Uma segunda caminhada entra apenas com tempo e acesso.",
        "region": "ca",
        "items": [
            {
                "time": "~08:00",
                "text": "☕ Café e check-out em Crescent City",
                "type": "food"
            },
            {
                "time": "~09:00",
                "text": "🌲 <strong>Stout Memorial Grove</strong>, em Jedediah Smith: volta fácil de cerca de 800 m entre as sequoias. Se Howland Hill Road não estiver em boas condições, fazer Simpson-Reed Trail em vez do bosque",
                "type": ""
            },
            {
                "time": "~12:00",
                "text": "🥪 Piquenique de mochila ou almoço simples no trajeto pela US-101, conforme o tempo",
                "type": "food"
            },
            {
                "time": "~13:30",
                "text": "🥾 Extra 1 — <strong>Prairie Creek</strong>: escolher Big Tree Wayside e um trecho curto a pé entre as árvores, se tiver tempo",
                "type": ""
            },
            {
                "time": "~13:30",
                "text": "🌿 Extra 2 — <strong>Lady Bird Johnson Grove</strong>: volta de cerca de 2 km pela floresta, no lugar de Prairie Creek. Pular se o acesso não estiver bom",
                "type": "",
                "stateIndex": 6
            },
            {
                "time": "~15:15",
                "text": "🚗 Continuar pela US-101 até <strong>Eureka</strong> ou <strong>Arcata</strong>",
                "type": "drive",
                "stateIndex": 4
            },
            {
                "time": "~16:30",
                "text": "🏨 Check-in em Eureka/Arcata. Se ficar em Eureka, jantar no Lost Coast Brewery & Cafe é uma opção; não precisa sair de Arcata só para isso",
                "type": "",
                "stateIndex": 5
            }
        ]
    },
    {
        "photo": "img/activities/golden_gate_bridge.jpg",
        "shortLoc": "SF",
        "location": "Eureka / Arcata → San Francisco",
        "route": "Chegada pela Golden Gate 🌉",
        "note": "A travessia da ponte faz parte do caminho. Se a visibilidade estiver ruim, deixar o mirante para o fim do dia seguinte.",
        "region": "ca",
        "items": [
            {
                "time": "~07:45",
                "text": "☕ Café e check-out",
                "type": "food"
            },
            {
                "time": "~08:30",
                "text": "🚗 Descer pela US-101 rumo à baía, sem desvio pela CA-1. Deixar margem para o trânsito de sexta na chegada",
                "type": "drive"
            },
            {
                "time": "~11:00",
                "text": "⚡ Janela para recarga em <strong>Leggett</strong> ou onde o navegador indicar ao longo da US-101",
                "type": "charge"
            },
            {
                "time": "~12:30",
                "text": "🍽️ Pausa para almoço em Ukiah ou junto à recarga, conforme o andamento",
                "type": "food"
            },
            {
                "time": "~15:30",
                "text": "🌉 <strong>Battery Spencer</strong> (Marin) se houver luz, visibilidade e vaga. Se não, cruzar direto para San Francisco",
                "type": ""
            },
            {
                "time": "~17:00",
                "text": "🏨 Check-in por duas noites. Deixar as malas no hotel antes de sair a pé",
                "type": "",
                "stateIndex": 6
            },
            {
                "time": "~18:00",
                "text": "🏮 <strong>Chinatown de SF</strong> a pé, pelo Dragon's Gate e pela Grant Avenue. Escolher só uma saída nesta noite",
                "type": "",
                "stateIndex": 5
            },
            {
                "time": "~18:00",
                "text": "🍕 Alternativa: jantar em <strong>North Beach</strong>; Tony's Pizza Napoletana é uma opção se a espera estiver curta. Se seu foco for a Nintendo em Union Square, deixar Chinatown e a pizza para outra vez",
                "type": "food",
                "stateIndex": 7
            }
        ],
        "chargeStops": [
            {
                "name": "Leggett, CA",
                "leg": "Eureka / Arcata → San Francisco",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/alcatraz.jpg",
        "shortLoc": "SF",
        "location": "San Francisco — Alcatraz e waterfront",
        "route": "Alcatraz e Pier 39 🛥️",
        "note": "Day Tour oficial com desembarque na ilha, previsto para a manhã de 13/02. Horário e disponibilidade ainda não confirmados.",
        "region": "ca",
        "items": [
            {
                "time": "~08:00",
                "text": "☕ Café e saída para o Embarcadero; ajustar ao ferry que conseguir reservar",
                "type": "food"
            },
            {
                "time": "~09:00",
                "text": "🎟️ Chegar ao <strong>Pier 33</strong> 30 min antes do horário reservado. Conferir passagem e levar corta-vento para o ferry",
                "type": "",
                "stateIndex": 5
            },
            {
                "time": "~09:30",
                "text": "🛥️ <strong>Alcatraz</strong> — exemplo de horário (não reservado) para o Day Tour. Separar cerca de 3 h para ferry, subida até a prisão, audioguia em português e volta ao Pier 33",
                "type": "highlight",
                "stateIndex": 1
            },
            {
                "time": "~12:45",
                "text": "🦭 Na volta do ferry, seguir pelo calçadão até o <strong>Pier 39</strong> para ver os leões-marinhos nas plataformas do lado oeste",
                "type": "",
                "stateIndex": 3
            },
            {
                "time": "~13:15",
                "text": "🍽️ Almoço no waterfront: <strong>Boudin Bakery</strong> para sopa de mariscos no pão, ou lanche perto do píer",
                "type": "food",
                "stateIndex": 2
            },
            {
                "time": "~14:45",
                "text": "⚓ <strong>Fisherman's Wharf</strong> — seguir a pé pela Jefferson Street até os barcos. Parar para café ou encerrar aqui se já estiver cansado",
                "type": "",
                "stateIndex": 6
            },
            {
                "time": "~16:00",
                "text": "🌉 Extra: <strong>Golden Gate Overlook</strong>, no Presidio, se o mirante ficou faltando e houver boa visibilidade. Se já viu a ponte, escolher Lombard Street ou Ferry Building, ou ficar livre",
                "type": "",
                "stateIndex": 4
            }
        ]
    },
    {
        "photo": "img/activities/tunnel_view.jpg",
        "shortLoc": "Yosemite",
        "location": "San Francisco → Yosemite",
        "route": "Yosemite pelo oeste 🏞️",
        "note": "Não depender da Tioga Road. Deixar a chegada flexível, sem trilha marcada.",
        "region": "ca",
        "items": [
            {
                "time": "~08:00",
                "text": "☕ Café e check-out em San Francisco",
                "type": "food"
            },
            {
                "time": "~08:45",
                "text": "🚗 Cruzar a baía e o Central Valley rumo a <strong>Yosemite</strong>. Usar CA-120 ou CA-140 conforme a hospedagem e as estradas abertas",
                "type": "drive"
            },
            {
                "time": "~11:00",
                "text": "⚡ Conferir recarga em <strong>Manteca</strong> ou outra estação do lado oeste antes da serra. Validar as regras de tração do parque e da locadora",
                "type": "charge"
            },
            {
                "time": "~12:30",
                "text": "🥪 Almoço antes de entrar no parque. Mariposa é opção se for pela CA-140; pela CA-120, parar quando for conveniente",
                "type": "food"
            },
            {
                "time": "~15:30",
                "text": "🏨 Check-in na região do vale ou em <strong>El Portal</strong> — três noites. Deixar o resto do dia para descansar",
                "type": ""
            },
            {
                "time": "~18:30",
                "text": "🌦️ Conferir qual dos dois dias tem melhor previsão e acesso ao vale; se o melhor for o feriado, antecipar o passeio principal",
                "type": ""
            }
        ]
    },
    {
        "photo": "img/activities/half_dome.jpg",
        "shortLoc": "Yosemite",
        "location": "Yosemite — dia flexível",
        "route": "Feriado sem compromisso fixo ❄️",
        "note": "É feriado federal. Se for o dia de melhor tempo, antecipar a programação de Yosemite Valley.",
        "region": "ca",
        "items": [
            {
                "time": "~09:00",
                "text": "☕ Café sem pressa",
                "type": "food"
            },
            {
                "time": "~10:00",
                "text": "🌦️ Conferir nuvens sobre o vale, exigência de correntes e gelo nas trilhas. Se for o melhor dia, trocar com o passeio principal",
                "type": ""
            },
            {
                "time": "~12:30",
                "text": "🥪 Almoço perto da hospedagem ou em <strong>Yosemite Village</strong> se já estiver no vale",
                "type": "food"
            },
            {
                "time": "~14:00",
                "text": "🏞️ Se mantiver o dia flexível, escolher só uma caminhada: <strong>Sentinel Bridge</strong> para ver o Half Dome sobre o rio, se estiver aberto, ou descanso na base",
                "type": ""
            },
            {
                "time": "~18:30",
                "text": "🛌 Dormir na mesma base",
                "type": ""
            }
        ]
    },
    {
        "photo": "img/activities/el_capitan.jpg",
        "shortLoc": "Yosemite",
        "location": "Yosemite Valley",
        "route": "Um dia inteiro no vale 🏔️",
        "note": "Trocar com o dia anterior se o tempo ajudar. Não é preciso encaixar Mariposa Grove ou outra região.",
        "region": "ca",
        "items": [
            {
                "time": "~08:00",
                "text": "☕ Café antes de sair para o vale",
                "type": "food"
            },
            {
                "time": "~09:30",
                "text": "🏔️ <strong>El Capitan Meadow</strong> — fotografar o paredão da área permitida junto à estrada. Ficar fora do prado",
                "type": ""
            },
            {
                "time": "~12:00",
                "text": "🥪 Piquenique se o tempo estiver bom ou almoço em <strong>Yosemite Village</strong>; aproveitar para checar acessos no centro de visitantes",
                "type": "food"
            },
            {
                "time": "~13:15",
                "text": "💧 <strong>Lower Yosemite Fall</strong> — circuito de 1,6 km, cerca de 30 min. Pode ter gelo perto da ponte; fazer só o trecho que estiver seguro",
                "type": ""
            },
            {
                "time": "~15:15",
                "text": "📸 <strong>Tunnel View</strong> — desvio pela CA-41 para ver o vale e o Half Dome. Mirante junto ao estacionamento, sem trilha; pular se o acesso fechar ou as nuvens taparem a vista",
                "type": "",
                "stateIndex": 5
            },
            {
                "time": "~16:30",
                "text": "❄️ Voltar à hospedagem com luz. Se já fez o passeio na véspera, deixar o dia todo livre ou repetir só o trecho favorito",
                "type": "",
                "stateIndex": 4
            }
        ]
    },
    {
        "photo": "img/activities/general_grant.jpg",
        "shortLoc": "Sequoia",
        "location": "Yosemite → Three Rivers",
        "route": "Sierra Nevada pelo lado oeste 🌲",
        "note": "Grant Grove é opcional via CA-180. Não contar com Cedar Grove nem com a ligação interna entre os parques.",
        "region": "ca",
        "items": [
            {
                "time": "~07:45",
                "text": "☕ Café e check-out",
                "type": "food"
            },
            {
                "time": "~08:30",
                "text": "🚗 Descer pelo lado oeste rumo a <strong>Three Rivers</strong>. Se a CA-180 estiver ruim, seguir direto pelo vale central sem desvio ao parque",
                "type": "drive"
            },
            {
                "time": "~11:30",
                "text": "⚡ <strong>Fresno</strong> antes do desvio pela CA-180, ou <strong>Visalia</strong> se seguir direto. Sair da estação com folga para a subida ao parque no dia seguinte",
                "type": "charge"
            },
            {
                "time": "~12:15",
                "text": "🥪 Almoço junto à recarga ou na estrada; levar algo para comer se subir pela CA-180",
                "type": "food"
            },
            {
                "time": "~14:00",
                "text": "🌲 Opcional: <strong>Grant Grove</strong> via CA-180 para ver a General Grant Tree na trilha de cerca de 0,5 km. Voltar pela CA-180; só subir com acesso aberto e janela de luz suficiente",
                "type": ""
            },
            {
                "time": "~17:30",
                "text": "🏨 Check-in em <strong>Three Rivers</strong> — duas noites. Chegada mais cedo se pular Grant Grove; jantar e conferir as condições para amanhã",
                "type": ""
            }
        ],
        "chargeStops": [
            {
                "name": "Fresno, CA",
                "leg": "Yosemite → Three Rivers",
                "critical": false
            },
            {
                "name": "Visalia, CA",
                "leg": "Yosemite → Three Rivers",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/general_sherman_tree.jpg",
        "shortLoc": "Sequoia",
        "location": "Sequoia National Park",
        "route": "General Sherman e Congress Trail 🌲",
        "note": "Evitar passeios longos se houver gelo; conferir regras de tração e o retorno a Three Rivers.",
        "region": "ca",
        "items": [
            {
                "time": "~08:00",
                "text": "☕ Café e conferência de neve, tração e estacionamento antes da subida; separar água, lanche e calçado aderente",
                "type": "food"
            },
            {
                "time": "~08:45",
                "text": "🚗 Subir pela entrada de Ash Mountain e pela <strong>Generals Highway</strong> rumo a Giant Forest. Reservar tempo extra para curvas e condições de inverno",
                "type": "drive",
                "stateIndex": 5
            },
            {
                "time": "~10:30",
                "text": "🌲 <strong>General Sherman Tree</strong> — ver a maior árvore do mundo em volume de tronco. Usar o acesso e estacionamento indicados pelo parque no dia",
                "type": "highlight",
                "stateIndex": 1
            },
            {
                "time": "~12:30",
                "text": "🥪 Pausa para lanche de mochila. Não depender de restaurante aberto na parte alta",
                "type": "food",
                "stateIndex": 2
            },
            {
                "time": "~13:15",
                "text": "🥾 <strong>Congress Trail</strong> — trecho opcional entre sequoias saindo da área da Sherman. Fazer ida e volta curta e pular se houver gelo; não precisa completar o circuito",
                "type": "",
                "stateIndex": 3
            },
            {
                "time": "~15:00",
                "text": "🛌 Começar a descida de volta a Three Rivers com margem de luz. Jantar perto da hospedagem; The Gateway Restaurant é uma opção se estiver aberto",
                "type": "",
                "stateIndex": 4
            }
        ]
    },
    {
        "photo": "img/activities/three_rivers_ca.jpg",
        "shortLoc": "LA",
        "location": "Three Rivers → Los Angeles",
        "route": "Chegada a Los Angeles 🌴",
        "note": "Três noites em LA antes do voo fixo. Deixar a chegada leve.",
        "region": "ca",
        "items": [
            {
                "time": "~08:00",
                "text": "☕ Café e check-out em Three Rivers",
                "type": "food"
            },
            {
                "time": "~09:00",
                "text": "🚗 Descer pela CA-198 e seguir pela CA-99 via Bakersfield, depois I-5 rumo a <strong>Los Angeles</strong>. Conferir o trecho de Grapevine antes da saída",
                "type": "drive"
            },
            {
                "time": "~10:00",
                "text": "⚡ <strong>Visalia</strong> para recarga se necessário, ou seguir para a estação indicada pelo navegador ao longo do caminho",
                "type": "charge"
            },
            {
                "time": "~12:00",
                "text": "🍽️ Almoço na estrada, na altura de Bakersfield ou junto à recarga conforme o andamento",
                "type": "food"
            },
            {
                "time": "~15:00",
                "text": "🏨 Check-in em Los Angeles — três noites. Deixar folga para o trânsito de sexta",
                "type": ""
            },
            {
                "time": "~18:30",
                "text": "🚶 Caminhada curta no bairro ou jantar perto do hotel. O litoral fica para amanhã",
                "type": ""
            }
        ],
        "chargeStops": [
            {
                "name": "Visalia, CA",
                "leg": "Three Rivers → Los Angeles",
                "critical": false
            }
        ]
    },
    {
        "photo": "img/activities/santa_monica_pier.jpg",
        "shortLoc": "LA",
        "location": "Los Angeles — litoral",
        "route": "Santa Monica e Venice se der vontade 🌴",
        "note": "Evitar atravessar a cidade. Ficar pelo litoral e deixar o dia leve.",
        "region": "ca",
        "items": [
            {
                "time": "~09:00",
                "text": "☕ Café perto da hospedagem",
                "type": "food"
            },
            {
                "time": "~10:00",
                "text": "🌴 <strong>Santa Monica Pier</strong> — caminhar até a placa da Route 66 e ver o Pacific Park. Se quiser mais um trecho a pé, seguir pelo calçadão ou pelo Palisades Park",
                "type": ""
            },
            {
                "time": "~12:30",
                "text": "🍽️ Almoço perto do píer. Dá para escolher um lugar na Ocean Ave ou caminhar até a Third Street Promenade",
                "type": "food"
            },
            {
                "time": "~14:30",
                "text": "🏖️ Opcional: <strong>Venice Beach</strong>, pelo Ocean Front Walk, para ver os grafites, o skatepark e a orla. Se preferir, ficar em Santa Monica",
                "type": ""
            },
            {
                "time": "~17:00",
                "text": "🛌 Voltar ao hotel ou ficar mais um pouco na praia se o tempo estiver bom; jantar sem reserva",
                "type": ""
            }
        ]
    },
    {
        "photo": "img/activities/griffith_observatory.jpg",
        "shortLoc": "LA",
        "location": "Los Angeles — passeio principal à escolha",
        "route": "Science Center ou Getty, sem pressa 🎬",
        "note": "Escolher um passeio principal. Griffith só se houver tempo, energia e boa visibilidade.",
        "region": "ca",
        "items": [
            {
                "time": "~08:45",
                "text": "☕ Café e saída de acordo com o horário da atração escolhida. Fazer só uma das duas opções da manhã",
                "type": "food"
            },
            {
                "time": "~10:00",
                "text": "🔬 Opção 1 — <strong>California Science Center</strong>: explorar as galerias de ciência e Ecosystems. Para ver o Endeavour no Samuel Oschin Air and Space Center, verificar e reservar horário",
                "type": ""
            },
            {
                "time": "~10:00",
                "text": "🎨 Opção 2 — <strong>Getty Center</strong>: tram até o museu, jardim central e galerias abertas. Entrada gratuita com horário reservado; confirmar quais pavilhões estarão abertos",
                "type": "",
                "stateIndex": 5
            },
            {
                "time": "~13:00",
                "text": "🍽️ Almoço perto da atração escolhida, sem atravessar a cidade só para comer",
                "type": "food",
                "stateIndex": 2
            },
            {
                "time": "~16:30",
                "text": "🌇 Extra: <strong>Griffith Observatory</strong> para ver a cidade e o letreiro de Hollywood. Só ir se der vontade e o céu estiver limpo; deixar folga para trânsito e estacionamento",
                "type": "",
                "stateIndex": 3
            },
            {
                "time": "~19:30",
                "text": "🧳 Organizar malas, documentos e devolução do carro para a manhã do voo",
                "type": "",
                "stateIndex": 4
            }
        ]
    },
    {
        "photo": "img/activities/santa_monica_pier.jpg",
        "shortLoc": "LAX",
        "location": "LA → Voo de volta ✈️",
        "route": "Último dia — aeroporto! 🇧🇷",
        "note": "Devolução do Tesla + voo de volta. Chegada no Rio dia 23/02.",
        "region": "ca",
        "items": [
            {
                "time": "08:00",
                "text": "☕ Café + check-out do hotel",
                "type": ""
            },
            {
                "time": "08:30",
                "text": "🛒 Compras de última hora (mercado/Target)",
                "type": ""
            },
            {
                "time": "09:30",
                "text": "🚗 Devolução do <strong>Tesla</strong> no LAX",
                "type": "drive"
            },
            {
                "time": "10:00",
                "text": "🛫 Chegada no LAX — check-in + despachar malas",
                "type": ""
            },
            {
                "time": "11:00",
                "text": "🛍️ Duty free + almoço no aeroporto",
                "type": "food"
            },
            {
                "time": "14:00",
                "text": "✈️ Voo AA 608 → Miami (conexão)",
                "type": "drive"
            },
            {
                "time": "22:00",
                "text": "🛬 Chegada em Miami",
                "type": ""
            },
            {
                "time": "23:15",
                "text": "✈️ Voo AA 905 → Rio de Janeiro",
                "type": "drive"
            }
        ],
        "tips": [
            "Chegada no Rio: 23/02 (terça) às 09:25 🇧🇷 Bem-vindos de volta!"
        ],
        "day": 33,
        "title": "Dia 33 — Seg, 22/02"
    }
];

const hotels = [
    {
        "num": 1,
        "name": "Marriott Marquis, Times Square, NY",
        "checkin": "21/01",
        "checkout": "25/01",
        "nights": 4
    },
    {
        "num": 2,
        "name": "Las Vegas, NV",
        "checkin": "25/01",
        "checkout": "29/01",
        "nights": 4
    },
    {
        "num": 3,
        "name": "Springdale, UT (Zion)",
        "checkin": "29/01",
        "checkout": "31/01",
        "nights": 2
    },
    {
        "num": 4,
        "name": "Bryce Canyon City / Tropic, UT",
        "checkin": "31/01",
        "checkout": "01/02",
        "nights": 1
    },
    {
        "num": 5,
        "name": "Burley, ID",
        "checkin": "01/02",
        "checkout": "02/02",
        "nights": 1
    },
    {
        "num": 6,
        "name": "Arlington, OR",
        "checkin": "02/02",
        "checkout": "03/02",
        "nights": 1
    },
    {
        "num": 7,
        "name": "Forks, WA (Olympic)",
        "checkin": "03/02",
        "checkout": "07/02",
        "nights": 4
    },
    {
        "num": 8,
        "name": "Cannon Beach, OR",
        "checkin": "07/02",
        "checkout": "09/02",
        "nights": 2
    },
    {
        "num": 9,
        "name": "Coos Bay, OR",
        "checkin": "09/02",
        "checkout": "10/02",
        "nights": 1
    },
    {
        "num": 10,
        "name": "Crescent City, CA",
        "checkin": "10/02",
        "checkout": "11/02",
        "nights": 1
    },
    {
        "num": 11,
        "name": "Eureka / Arcata, CA",
        "checkin": "11/02",
        "checkout": "12/02",
        "nights": 1
    },
    {
        "num": 12,
        "name": "San Francisco, CA",
        "checkin": "12/02",
        "checkout": "14/02",
        "nights": 2
    },
    {
        "num": 13,
        "name": "Yosemite Valley / El Portal, CA",
        "checkin": "14/02",
        "checkout": "17/02",
        "nights": 3
    },
    {
        "num": 14,
        "name": "Three Rivers, CA (Sequoia)",
        "checkin": "17/02",
        "checkout": "19/02",
        "nights": 2
    },
    {
        "num": 15,
        "name": "Los Angeles, CA",
        "checkin": "19/02",
        "checkout": "22/02",
        "nights": 3
    }
];


const parks = [
    {
        "name": "🏜️ Death Valley National Park",
        "days": "Dia 7",
        "highlights": "Bate-volta opcional de Las Vegas: Zabriskie Point e Badwater Basin, se acessíveis.",
        "visitItem": "Zabriskie Point"
    },
    {
        "name": "🏞️ Zion National Park",
        "days": "Dia 10",
        "highlights": "Riverside Walk e Watchman Trail; base em Springdale."
    },
    {
        "name": "🏔️ Bryce Canyon National Park",
        "days": "Dia 11",
        "highlights": "Sunset Point e Sunrise Point, conforme neve, gelo e acesso."
    },
    {
        "name": "🌲 Olympic National Park",
        "days": "Dias 15–17",
        "highlights": "Hoh Rain Forest, Ruby Beach ou Rialto Beach e um dia flexível em Forks."
    },
    {
        "name": "🌲 Redwood National Park",
        "days": "Dia 22",
        "highlights": "Jedediah Smith, Prairie Creek e Lady Bird Johnson Grove como opções."
    },
    {
        "name": "🏞️ Yosemite National Park",
        "days": "Dias 26–27",
        "highlights": "Yosemite Valley, El Capitan Meadow, Lower Yosemite Fall e Tunnel View."
    },
    {
        "name": "🌲 Kings Canyon National Park",
        "days": "Dia 28",
        "highlights": "Grant Grove como desvio opcional; não contar com Cedar Grove no inverno.",
        "visitItem": "Grant Grove"
    },
    {
        "name": "🌲 Sequoia National Park",
        "days": "Dia 29",
        "highlights": "General Sherman Tree e Congress Trail, conforme estradas e trilhas."
    }
];


// ==================== REORDERING SYSTEM ====================
// Para reordenar dias: basta mover o objeto dentro do array `days`.
// Tudo é recalculado automaticamente: número do dia, título com data,
// mapa de fotos (dayPhotos) e lista de superchargers.
//
// ⚠️ Se mudar dias de hotel/parque, atualize `hotels` e `parks` manualmente.

const TRIP_START = new Date(2027, 0, 21);
const WEEKDAYS_PT = ['Dom','Seg','Ter','Qua','Qui','Sex','Sab'];

// Rebuilt at init — do NOT edit manually
var dayPhotos = {};
var superchargers = [];

function initDays() {
    if (typeof window !== 'undefined' && window.__daysInitialized) return;
    dayPhotos = {};
    superchargers = [];
    days.forEach(function(d, i) {
        // Auto-assign day number from array position
        d.day = i + 1;

        // Auto-compute title with weekday and date
        var dt = new Date(TRIP_START);
        dt.setDate(dt.getDate() + i);
        var dd = String(dt.getDate()).padStart(2, '0');
        var mm = String(dt.getMonth() + 1).padStart(2, '0');
        d.title = 'Dia ' + d.day + ' \u2014 ' + WEEKDAYS_PT[dt.getDay()] + ', ' + dd + '/' + mm + (d.titleSuffix || '');

        // Rebuild dayPhotos map
        if (d.photo) dayPhotos[d.day] = d.photo;

        // Rebuild superchargers from embedded chargeStops
        if (d.chargeStops) {
            d.chargeStops.forEach(function(cs) {
                superchargers.push({
                    day: d.day,
                    name: cs.name,
                    leg: cs.leg,
                    critical: cs.critical,
                    note: cs.note || undefined
                });
            });
        }
    });
    if (typeof window !== 'undefined') window.__daysInitialized = true;
}

// Run on load
initDays();
