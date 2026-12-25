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
                "time": "Após desembarque",
                "text": "🚗 Retirar o Tesla e seguir pela I-15 rumo a <strong>Las Vegas</strong>",
                "type": "drive"
            },
            {
                "time": "Na estrada",
                "text": "⚡ Programar recarga pelo navegador; <strong>Barstow</strong> é uma opção no caminho",
                "type": "charge"
            },
            {
                "time": "À noite",
                "text": "🏨 Check-in em <strong>Las Vegas</strong> — primeira de quatro noites",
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
                "time": "Manhã",
                "text": "☕ Café sem pressa",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🛌 Tempo livre para descansar no hotel",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🍽️ Almoço perto da hospedagem",
                "type": "food"
            },
            {
                "time": "Fim da tarde",
                "text": "🚶 Caminhada pela <strong>Las Vegas Strip</strong>",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🍽️ Jantar sem compromisso de horário",
                "type": "food"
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
                "time": "Manhã",
                "text": "🥪 Café e preparar água e lanche se for pegar estrada",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "⚡ Conferir autonomia de ida e volta e recarga em <strong>Pahrump</strong>",
                "type": "charge"
            },
            {
                "time": "Manhã",
                "text": "🚗 Se for ao parque, seguir de <strong>Las Vegas</strong> para <strong>Death Valley</strong>",
                "type": "drive"
            },
            {
                "time": "No parque",
                "text": "🏜️ Mirantes de <strong>Zabriskie Point</strong> e <strong>Badwater Basin</strong>, conforme os acessos",
                "type": ""
            },
            {
                "time": "Tarde",
                "text": "🚗 Voltar para Vegas com margem de bateria e de luz",
                "type": "drive"
            },
            {
                "time": "Noite",
                "text": "🍽️ Jantar em <strong>Las Vegas</strong>",
                "type": "food"
            }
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
                "time": "Manhã",
                "text": "☕ Café com calma",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🎰 Se fez Death Valley, deixar o dia inteiro livre em <strong>Las Vegas</strong>",
                "type": ""
            },
            {
                "time": "Manhã alternativa",
                "text": "🚗 Se não fez Death Valley, pode escolher um bate-volta a <strong>Valley of Fire</strong>",
                "type": "drive"
            },
            {
                "time": "Almoço",
                "text": "🥪 Almoço ou lanche, conforme a escolha do dia",
                "type": "food"
            },
            {
                "time": "À tarde",
                "text": "🌅 Se for a Valley of Fire, escolher poucos mirantes e voltar ainda com luz",
                "type": ""
            },
            {
                "time": "À noite",
                "text": "🧳 Última noite em Vegas; preparar a saída para <strong>Springdale</strong>",
                "type": ""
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
                "time": "Manhã",
                "text": "☕ Café e check-out em Las Vegas",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Seguir pela I-15 rumo a <strong>Springdale</strong>",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Se precisar, recarregar em <strong>St. George</strong>",
                "type": "charge"
            },
            {
                "time": "Tarde",
                "text": "🏨 Check-in em <strong>Springdale</strong> — duas noites",
                "type": ""
            },
            {
                "time": "Fim da tarde",
                "text": "🚶 Caminhada pelo centrinho ou trecho da <strong>Pa’rus Trail</strong>, se der tempo",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🍽️ Jantar perto da hospedagem",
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
                "time": "Manhã",
                "text": "☕ Café em Springdale",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "ℹ️ Conferir o acesso ao canyon e as trilhas abertas no parque",
                "type": ""
            },
            {
                "time": "Manhã",
                "text": "🥾 <strong>Riverside Walk</strong> como passeio principal, se aberto",
                "type": "highlight"
            },
            {
                "time": "Almoço",
                "text": "🍽️ Almoço ou piquenique, conforme o clima",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🏞️ <strong>Watchman Trail</strong> como opção, sem compromisso",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🛌 Segunda noite em Springdale, sem trocar de hotel",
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
                "time": "Manhã",
                "text": "☕ Café e check-out em Springdale",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Seguir pela UT-9 se o acesso estiver aberto",
                "type": "drive"
            },
            {
                "time": "Almoço",
                "text": "🍽️ Almoço simples antes dos mirantes",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🏔️ Priorizar <strong>Sunset Point</strong> e <strong>Sunrise Point</strong>, se acessíveis",
                "type": ""
            },
            {
                "time": "Fim da tarde",
                "text": "🏨 Pernoite em <strong>Bryce Canyon City</strong> ou <strong>Tropic</strong>",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🧳 Deixar tudo pronto para sair cedo rumo a Idaho",
                "type": ""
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
                "time": "Cedo",
                "text": "☕ Café, check-out e conferir estradas antes de sair",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Seguir pela I-15, sem parada no centro de <strong>Salt Lake City</strong>",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Planejar recargas no navegador; <strong>Salt Lake City</strong> só se fizer sentido para a autonomia",
                "type": "charge"
            },
            {
                "time": "Almoço",
                "text": "🥪 Pausa para almoço e descanso sem esticar o dia",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🚗 Seguir pela I-84 até <strong>Burley</strong>",
                "type": "drive"
            },
            {
                "time": "Chegada",
                "text": "🏨 Check-in e descanso em Burley",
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
        "photo": "img/activities/columbia_river_gorge.jpg",
        "shortLoc": "Arlington",
        "location": "Burley → Arlington, Oregon",
        "route": "I-84 e Blue Mountains — 2 de 3 🚗",
        "note": "Cerca de 7h45 ao volante, fora pausas, recarga e clima. Conferir Blue Mountains no TripCheck antes de sair.",
        "region": "pnw",
        "items": [
            {
                "time": "Cedo",
                "text": "☕ Café e check-out em Burley",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Seguir pela I-84; sem desvio para Twin Falls",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Validar recarga em <strong>Baker City</strong> ou <strong>Pendleton</strong>",
                "type": "charge"
            },
            {
                "time": "Almoço",
                "text": "🥪 Pausa para almoço e descanso, conforme o andamento da viagem",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🚗 Continuar pela I-84 até <strong>Arlington</strong>",
                "type": "drive"
            },
            {
                "time": "Chegada",
                "text": "🏨 Check-in em Arlington; noite sem programação",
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
                "time": "Cedo",
                "text": "☕ Café e check-out em Arlington",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Seguir pela I-84 no <strong>Columbia River Gorge</strong>, depois I-205 e I-5",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Validar recarga em <strong>Hood River</strong>, <strong>Centralia</strong> ou <strong>Aberdeen</strong>",
                "type": "charge"
            },
            {
                "time": "Almoço",
                "text": "🥪 Pausa para almoço e descanso",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🚗 US-12 para Aberdeen e US-101 até <strong>Forks</strong>, sem desvio para Olympia",
                "type": "drive"
            },
            {
                "time": "Chegada",
                "text": "🏨 Check-in em Forks — quatro noites",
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
                "time": "Manhã",
                "text": "☕ Café em Forks",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "ℹ️ Conferir as condições da estrada para <strong>Hoh Rain Forest</strong>",
                "type": ""
            },
            {
                "time": "Manhã",
                "text": "🌿 <strong>Hall of Mosses</strong>, se a região estiver acessível",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🥪 Piquenique ou almoço em Forks",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🌲 Se o acesso ao Hoh estiver fechado, considerar <strong>Lake Crescent</strong> e <strong>Marymere Falls</strong>",
                "type": ""
            },
            {
                "time": "Fim da tarde",
                "text": "🛌 Voltar a Forks com calma",
                "type": ""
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
                "time": "Manhã",
                "text": "☕ Café e conferir previsão e marés",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🌊 Escolher <strong>Ruby Beach</strong> ou <strong>Rialto Beach</strong>",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🥪 Almoço ou piquenique conforme o clima",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "📸 Segunda praia só se houver tempo e acesso seguro",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🛌 Voltar a Forks; manter o próximo dia flexível",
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
                "time": "Manhã",
                "text": "☕ Café sem pressa em Forks",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🛌 Descanso ou tempo livre perto do hotel",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🍽️ Almoço sem horário fixo",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🌲 Se quiser sair, escolher uma parada curta ou visita que o clima impediu",
                "type": ""
            },
            {
                "time": "Noite",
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
                "time": "Manhã",
                "text": "☕ Café e check-out em Forks",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Descer pela US-101 rumo a <strong>Astoria</strong>",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Avaliar recarga em <strong>Aberdeen</strong>",
                "type": "charge"
            },
            {
                "time": "Almoço",
                "text": "🍽️ Almoço ou caminhada curta em Astoria",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🚗 Seguir a <strong>Cannon Beach</strong> para duas noites",
                "type": "drive"
            },
            {
                "time": "Fim da tarde",
                "text": "🏨 Check-in e passeio leve se houver luz",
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
                "time": "Manhã",
                "text": "☕ Café no centrinho",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🏖️ Ver <strong>Haystack Rock</strong> com atenção à maré",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🍽️ Almoço em Cannon Beach",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🌲 <strong>Ecola State Park</strong> se o acesso estiver aberto e der vontade",
                "type": ""
            },
            {
                "time": "Noite",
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
                "time": "Manhã",
                "text": "☕ Café e check-out",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Descer pela US-101",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Avaliar recarga em <strong>Lincoln City</strong> ou na chegada a <strong>Coos Bay</strong>",
                "type": "charge"
            },
            {
                "time": "Almoço",
                "text": "🥪 Pausa para almoço na estrada",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🌅 <strong>Heceta Head</strong> ou <strong>Cape Perpetua</strong>, conforme o clima",
                "type": ""
            },
            {
                "time": "Fim da tarde",
                "text": "🏨 Pernoite em Coos Bay",
                "type": ""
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
                "time": "Manhã",
                "text": "☕ Café e check-out em Coos Bay",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Seguir pela US-101 com parada breve em <strong>Bandon</strong> se houver tempo",
                "type": "drive"
            },
            {
                "time": "Almoço",
                "text": "🥪 Almoço ou lanche na estrada",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🌊 Um mirante do <strong>Samuel H. Boardman Scenic Corridor</strong>, se o acesso estiver bom",
                "type": ""
            },
            {
                "time": "Fim da tarde",
                "text": "🚗 Seguir a <strong>Crescent City</strong> antes de escurecer, se possível",
                "type": "drive"
            },
            {
                "time": "Chegada",
                "text": "🏨 Pernoite em Crescent City",
                "type": ""
            }
        ]
    },
    {
        "photo": "img/activities/fern_canyon.jpg",
        "shortLoc": "Redwood",
        "location": "Crescent City → Redwood → Eureka / Arcata",
        "route": "Sequoias costeiras sem pressa 🌲",
        "note": "Prioridade em Jedediah Smith. Uma segunda caminhada entra apenas com tempo e acesso.",
        "region": "ca",
        "items": [
            {
                "time": "Manhã",
                "text": "☕ Café e check-out em Crescent City",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🌲 Passeio curto em <strong>Jedediah Smith</strong>, conforme acesso",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🥪 Almoço ou piquenique",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🥾 Escolher <strong>Prairie Creek</strong> ou <strong>Lady Bird Johnson Grove</strong> se sobrar tempo",
                "type": ""
            },
            {
                "time": "Fim da tarde",
                "text": "🚗 Continuar pela US-101 até <strong>Eureka</strong> ou <strong>Arcata</strong>",
                "type": "drive"
            },
            {
                "time": "Chegada",
                "text": "🏨 Pernoite em Eureka / Arcata",
                "type": ""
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
                "time": "Manhã",
                "text": "☕ Café e check-out",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Descer pela US-101 rumo à baía",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Avaliar recarga em <strong>Leggett</strong> ou outra parada indicada no navegador",
                "type": "charge"
            },
            {
                "time": "Almoço",
                "text": "🍽️ Pausa para almoço durante o deslocamento",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🌉 Se houver luz e visibilidade, parar num mirante do lado de Marin e cruzar a <strong>Golden Gate Bridge</strong>",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🏨 Check-in; escolher Chinatown, Nintendo em Union Square ou jantar em North Beach",
                "type": ""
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
                "time": "Manhã",
                "text": "☕ Café antes de ir ao Pier 33",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🛥️ <strong>Alcatraz</strong> — ferry do Pier 33, ilha e audioguia da prisão; separar cerca de três horas",
                "type": "highlight"
            },
            {
                "time": "Almoço",
                "text": "🍽️ Almoço junto ao waterfront",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🦭 Caminhar até <strong>Pier 39</strong> e <strong>Fisherman’s Wharf</strong>",
                "type": ""
            },
            {
                "time": "Fim da tarde",
                "text": "🌉 Mirante da <strong>Golden Gate</strong> se ficou faltando; Lombard Street ou Ferry Building só como extra",
                "type": ""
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
                "time": "Manhã",
                "text": "☕ Café e check-out em San Francisco",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Seguir para <strong>Yosemite</strong> pelo lado oeste",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Conferir recarga e requisitos de tração antes de entrar na serra",
                "type": "charge"
            },
            {
                "time": "Almoço",
                "text": "🥪 Pausa para almoço no caminho",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🏨 Check-in na região do vale ou em El Portal — três noites",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🌦️ Conferir qual dos próximos dias tem as melhores condições para o vale",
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
                "time": "Manhã",
                "text": "☕ Café sem pressa",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🌦️ Conferir o tempo, exigência de correntes e condições das trilhas",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🥪 Almoço perto da base ou no vale",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🏞️ Caminhada curta no vale, neve ou descanso; sem desvio obrigatório",
                "type": ""
            },
            {
                "time": "Noite",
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
                "time": "Manhã",
                "text": "☕ Café antes de sair para o vale",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🏔️ <strong>El Capitan Meadow</strong>, conforme acesso e visibilidade",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🥪 Almoço ou piquenique no vale",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "💧 <strong>Lower Yosemite Fall</strong> ou <strong>Tunnel View</strong>, conforme as condições",
                "type": ""
            },
            {
                "time": "Fim da tarde",
                "text": "❄️ Se o vale já foi bem aproveitado na véspera, descansar ou repetir um passeio curto com calma",
                "type": ""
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
                "time": "Manhã",
                "text": "☕ Café e check-out",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Descer pelo lado oeste rumo a <strong>Three Rivers</strong>",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Avaliar recarga em <strong>Fresno</strong> ou <strong>Visalia</strong>",
                "type": "charge"
            },
            {
                "time": "Almoço",
                "text": "🥪 Pausa para almoço no caminho",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🌲 Desvio para <strong>Grant Grove</strong> apenas com estrada aberta e tempo de sobra",
                "type": ""
            },
            {
                "time": "Chegada",
                "text": "🏨 Check-in em <strong>Three Rivers</strong> — duas noites",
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
                "time": "Manhã",
                "text": "☕ Café e conferir estradas antes de subir",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🌲 <strong>General Sherman Tree</strong>, se a área estiver acessível",
                "type": "highlight"
            },
            {
                "time": "Almoço",
                "text": "🥪 Levar lanche ou almoçar conforme as condições",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🥾 Trecho curto do <strong>Congress Trail</strong>, se a trilha estiver boa",
                "type": ""
            },
            {
                "time": "Fim da tarde",
                "text": "🛌 Voltar a Three Rivers com margem de luz",
                "type": ""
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
                "time": "Manhã",
                "text": "☕ Café e check-out em Three Rivers",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🚗 Seguir rumo a <strong>Los Angeles</strong>",
                "type": "drive"
            },
            {
                "time": "No caminho",
                "text": "⚡ Avaliar recarga em <strong>Visalia</strong> e planejar as próximas etapas pelo navegador",
                "type": "charge"
            },
            {
                "time": "Almoço",
                "text": "🍽️ Pausa para almoço conforme o deslocamento",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🏨 Check-in em LA — três noites",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🚶 Caminhada curta ou jantar perto da hospedagem",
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
                "time": "Manhã",
                "text": "☕ Café perto da hospedagem",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🌴 Caminhar em <strong>Santa Monica</strong>",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🍽️ Almoço na região da praia",
                "type": "food"
            },
            {
                "time": "Tarde",
                "text": "🏖️ <strong>Venice</strong> se der vontade, sem compromisso",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🛌 Voltar com calma ao hotel",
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
                "time": "Manhã",
                "text": "☕ Café e conferir o horário da atração escolhida",
                "type": "food"
            },
            {
                "time": "Manhã",
                "text": "🔬 Escolher <strong>California Science Center</strong> ou <strong>Getty Center</strong>",
                "type": ""
            },
            {
                "time": "Almoço",
                "text": "🍽️ Almoço perto da atração",
                "type": "food"
            },
            {
                "time": "Fim da tarde",
                "text": "🌇 <strong>Griffith Observatory</strong> apenas se der vontade e as condições ajudarem",
                "type": ""
            },
            {
                "time": "Noite",
                "text": "🧳 Organizar malas e devolução do carro para a manhã seguinte",
                "type": ""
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
