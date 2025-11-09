function $(id){ return document.getElementById(id); }
function round(n,d){ var p=Math.pow(10,d||0); return Math.round(n*p)/p; }
function todayISO(){ return new Date().toISOString().slice(0,10); }

// Dengue: novos critérios
// Adultos: 80 mL/kg/dia
// Crianças (10–20 kg): 100 mL/kg/dia
// Distribuição: 1/3 SRO + 2/3 outros líquidos
function dengueHydration(ageYears, weightKg){
  var isChildRange = (weightKg >= 10 && weightKg <= 20);
  var total = isChildRange ? (100*weightKg) : (80*weightKg);
  var sro = total/3;
  var outros = total - sro;
  return {
    totalMlDay: Math.round(total),
    sroMl: Math.round(sro),
    outrosMl: Math.round(outros),
    sroLiters: round(sro/1000,1),
    outrosLiters: round(outros/1000,1),
    totalLiters: round(total/1000,1),
    hourlyMl: Math.round(total/24)
  };
}

function gecaPlan(ageYears, weightKg){
  var child = ageYears < 12;
  return {
    perEpisode: child ? Math.round(10*weightKg) : "200–250",
    dailySupport: child ? Math.round(60*weightKg) : null
  };
}

function lines(arr){ return arr.map(function(t){return '<div class="line">'+t+'</div>';}).join(''); }
function section(title,html){ return '<div class="section"><h3>'+title+'</h3>'+html+'</div>'; }

var TEXTS = {
  dengue: function(age,kg){
    var h = dengueHydration(age,kg);
    var preparo = 'DILUIR 1 ENVELOPE EM 1 L DE ÁGUA FILTRADA.';
    var distribuicao = 'HIDRATAÇÃO VIGOROSA: aproximadamente '+h.totalLiters+' L/dia — '+h.sroLiters+' L com Soro de Reidratação e '+h.outrosLiters+' L com água, sucos e chás claros sem açúcar.';
    return {
      title: "Dengue – Orientações ao paciente",
      what: "Dengue é uma virose transmitida pelo mosquito Aedes. A maioria melhora com suporte e hidratação. A fase de maior atenção costuma ocorrer entre o 3º e o 7º dia.",
      how: [
        preparo,
        distribuicao,
        "Beba em pequenos goles ao longo do dia. Se houver vômitos, pause 5–10 minutos e reinicie com volumes menores.",
        "Use apenas medicamentos indicados pelo médico; evite anti-inflamatórios por conta própria."
      ],
      alarm: [
        "Dor abdominal forte e contínua sem alívio.",
        "Vômitos persistentes que impedem a ingestão de líquidos.",
        "Falta de ar ou dificuldade para respirar.",
        "Febre alta (maior que 38,5°C) que não cede com os remédios.",
        "Desorientação, confusão, tonturas ou desmaios.",
        "Sinais de sangramento (olhos, ouvidos, boca), sangue na urina/fezes, aumento acentuado do fluxo menstrual, manchas escuras na pele."
      ],
      kpis: [
        ["Total diário", h.totalMlDay+" mL ("+h.totalLiters+" L)"],
        ["Por hora", h.hourlyMl+" mL/h"],
        ["SRO (1/3)", h.sroMl+" mL ("+h.sroLiters+" L)"],
        ["Outros (2/3)", h.outrosMl+" mL ("+h.outrosLiters+" L)"]
      ]
    };
  },
  geca: function(age,kg){
    var p = gecaPlan(age,kg), child = age < 12;
    return {
      title: "Gastroenterite aguda – Orientações",
      what: "Infecção intestinal com diarreia e/ou vômitos, geralmente autolimitada.",
      how: [
        child ? "Ofereça SRO aproximadamente "+p.perEpisode+" mL após cada evacuação ou vômito; meta diária infantil aproximada: "+p.dailySupport+" mL (ajuste por sede e diurese)."
              : "Após perdas, ingerir SRO 200–250 mL; fracionar em goles. Manter hidratação ao longo do dia.",
        "Alimentação leve (arroz, banana, maçã cozida, caldos).",
        "Evite bebidas alcoólicas, cafeína e refrigerantes no pico dos sintomas."
      ],
      alarm: [
        "Sinais de desidratação (boca seca, pouca urina, sonolência).",
        "Sangue nas fezes, febre alta persistente, vômitos incoercíveis.",
        "Piora em 24–48 horas ou incapacidade de manter hidratação."
      ]
    };
  },
  epistaxe: function(){
    return {
      title: "Epistaxe (sangramento nasal) – Como proceder",
      what: "Sangramento do nariz é comum e geralmente benigno. Muitas vezes é causado por trauma ao assoar, ar seco, alergias ou uso de sprays.",
      how: [
        "Sente-se e incline a cabeça levemente para a frente. Comprima a parte mole do nariz por 10 minutos, sem soltar.",
        "Aplique compressa fria no dorso do nariz. Evite deitar, assoar ou manipular o nariz após o controle.",
        "Mantenha o nariz umidificado com soro fisiológico; evite ambientes muito secos."
      ],
      alarm: [
        "Sangramento que dura mais de 20 minutos apesar da compressão correta.",
        "Fraqueza, palidez, tontura ou desmaio.",
        "Sangramento volumoso, uso de anticoagulantes, trauma facial importante ou recidivas frequentes."
      ]
    };
  },
  ivas: function(){ return {
    title: "IVAS / Gripe – Orientações",
    what: "Infecção viral de vias aéreas superiores com tosse, coriza e dor de garganta.",
    how: [
      "Hidratação, repouso e lavagem nasal com soro.",
      "Ambiente arejado; controle de dor/febre conforme orientação.",
      "Antibiótico não ajuda em viroses comuns."
    ],
    alarm: [
      "Falta de ar, febre por mais de 72 horas, dor torácica.",
      "Dor facial intensa, secreção purulenta persistente.",
      "Mal-estar que não melhora."
    ]};},
  sinusite: function(){ return {
    title: "Sinusite aguda – Orientações",
    what: "Inflamação dos seios da face com dor/pressão facial e congestão.",
    how: [
      "Lavagem nasal 2–3 vezes ao dia; hidratação e repouso relativo.",
      "Compressas mornas sobre o rosto; ambiente umidificado."
    ],
    alarm: ["Febre persistente, dor intensa, inchaço ao redor dos olhos, visão turva."]};},
  rinite: function(){ return {
    title: "Rinite alérgica – Orientações",
    what: "Inflamação alérgica do nariz por ácaros, poeira, pelos, mofo ou pólen.",
    how: [
      "Ambiente limpo e arejado; reduzir poeira e objetos que acumulem pó.",
      "Lavagem nasal diária com soro fisiológico."
    ],
    alarm: ["Falta de ar, chiado no peito, febre ou secreção purulenta persistente."]};},
  asma: function(){ return {
    title: "Crise de asma – Orientações",
    what: "Chiado e falta de ar por estreitamento das vias aéreas.",
    how: [
      "Usar inalador de resgate conforme prescrição (preferir espaçador).",
      "Evitar fumaça, poeira, mofo e cheiros fortes; manter hidratação."
    ],
    alarm: ["Fala entrecortada, coloração arroxeada, uso de musculatura acessória, piora apesar do inalador."]};},
  drge: function(){ return {
    title: "DRGE – Refluxo: como cuidar",
    what: "Retorno de ácido do estômago ao esôfago, causando queimação/azia.",
    how: [
      "Refeições menores; não deitar por 2–3 horas após comer.",
      "Reduzir café, álcool, refrigerantes, chocolate e frituras.",
      "Elevar a cabeceira 10–15 cm; buscar perda de peso se necessário."
    ],
    alarm: ["Dor torácica forte, vômitos com sangue, fezes negras, dificuldade progressiva para engolir."]};},
  constipacao: function(){ return {
    title: "Constipação – Como melhorar",
    what: "Fezes endurecidas e evacuações difíceis ou infrequentes.",
    how: [
      "Beber água regularmente; aumentar fibras (frutas, vegetais, aveia).",
      "Rotina diária para evacuar; atividade física.",
      "Laxantes apenas com orientação."
    ],
    alarm: ["Dor intensa, distensão, vômitos persistentes, sangramento volumoso."]};},
  hipertensao: function(){ return {
    title: "Pressão alta (sem emergência) – Orientações",
    what: "Elevação da pressão sem sinais de gravidade imediata.",
    how: [
      "Repouso, rechecagem da pressão e adesão ao tratamento.",
      "Reduzir sal; evitar anti-inflamatórios e descongestionantes; revisar medicações."
    ],
    alarm: ["Dor no peito, falta de ar, déficit neurológico, confusão, pressão muito alta com sintomas."]};},
  cefaleia: function(){ return {
    title: "Cefaleia / Enxaqueca – Orientações",
    what: "Dor de cabeça recorrente geralmente benigna.",
    how: [
      "Analgésicos seguros, repouso; evitar gatilhos (jejum, álcool, falta de sono).",
      "Ambiente silencioso e escuro; hidratação adequada."
    ],
    alarm: ["Cefaleia súbita em trovoada, febre com rigidez de nuca, déficit neurológico, trauma recente."]};},
  hemorroidas: function(){ return {
    title: "Hemorroidas – Como cuidar",
    what: "Veias dilatadas no reto/ânus com dor, coceira ou sangramento leve.",
    how: [
      "Banho de assento morno por 10–15 minutos, algumas vezes ao dia.",
      "Mais fibras e água; evitar esforço para evacuar.",
      "Higiene suave; evitar papel áspero e perfumes na região."
    ],
    alarm: ["Sangramento abundante, dor intensa, secreção com odor, febre."]};},
  entorse: function(){ return {
    title: "Entorse – Cuidados iniciais",
    what: "Lesão de ligamentos por torção.",
    how: [
      "Repouso relativo; gelo 15–20 minutos a cada 2–3 horas por 48 horas.",
      "Compressão elástica sem apertar; elevação do membro."
    ],
    alarm: ["Dor e inchaço intensos, incapacidade de apoiar, formigamento/dormência, mudança de cor."]};},
  abscesso: function(){ return {
    title: "Abscesso cutâneo – Cuidados",
    what: "Coleção de pus na pele por infecção local.",
    how: [
      "Higiene diária com água e sabão; compressas mornas por 15–20 minutos, 3–4 vezes ao dia.",
      "Não espremer; não manipular; manter unhas curtas."
    ],
    alarm: ["Febre alta, listras vermelhas, dor intensa, secreção com odor, progressão rápida."]};},
  otite: function(){ return {
    title: "Otite média aguda – Orientações",
    what: "Inflamação do ouvido médio com dor e febre.",
    how: [
      "Controle da dor; manter ouvido seco; não usar cotonete.",
      "Dormir com a cabeça levemente elevada."
    ],
    alarm: ["Febre alta persistente, secreção purulenta, perda auditiva súbita, tontura importante."]};},
  pneumonia: function(){ return {
    title: "Pneumonia leve – Orientações",
    what: "Infecção pulmonar; casos leves podem ser tratados em casa.",
    how: [
      "Repouso, hidratação e controle de febre/dor conforme orientação.",
      "Retomar atividades apenas após melhora consistente."
    ],
    alarm: ["Febre por mais de 72 horas, falta de ar progressiva, dor torácica intensa, confusão, coloração arroxeada."]};},
  lavagem_nasal: function(){ return {
    title: "Lavagem nasal — Passo a passo",
    what: "Irrigação com soro fisiológico para fluidificar secreções e aliviar a congestão.",
    how: [
      "Use soro 0,9% em temperatura ambiente.",
      "Incline levemente a cabeça e aplique com seringa ou irrigador.",
      "Adultos: 10–20 mL por narina, 2–4 vezes/dia; Crianças: 5–10 mL por narina, 2–4 vezes/dia.",
      "Higienize o dispositivo após cada uso."
    ],
    alarm: ["Dor de ouvido importante, sangramento nasal frequente, dor/pressão facial que piora com febre."]};},
  dor_abdominal: function(){ return {
    title: "Dor abdominal leve — Orientações",
    what: "Dor de barriga sem sinais de gravidade na avaliação inicial.",
    how: [
      "Hidratação e alimentação leve; evitar gorduras e excesso de café/álcool.",
      "Evitar anti-inflamatórios por conta própria; usar analgésicos simples quando orientado.",
      "Observar localização, intensidade e fatores que pioram/melhoram."
    ],
    alarm: ["Dor progressiva forte, vômitos persistentes, febre alta, pele/olhos amarelados, sangue nas fezes."]};},
  queimaduras: function(){ return {
    title: "Queimaduras leves — Cuidados iniciais",
    what: "Lesões superficiais por calor, sol ou contato breve.",
    how: [
      "Resfriar com água corrente por 10–20 minutos (não usar gelo direto).",
      "Manter a área limpa e coberta com curativo seco quando indicado; não estourar bolhas.",
      "Evitar pomadas caseiras, pasta de dente, manteiga/óleo."
    ],
    alarm: ["Área extensa, face/mãos/genitais, dor desproporcional, sinais de infecção (pus, odor), febre."]};},
  ansiedade_sono: function(){ return {
    title: "Ansiedade leve • Higiene do sono",
    what: "Sintomas de preocupação podem piorar o sono; rotinas ajudam a regular.",
    how: [
      "Manter horários regulares para deitar e acordar; evitar telas 1–2 horas antes de dormir.",
      "Ambiente silencioso, escuro e fresco; evitar cafeína/álcool à noite.",
      "Técnicas de respiração/relaxamento; registrar pensamentos e planejar o dia seguinte.",
      "Atividade física regular durante o dia."
    ],
    alarm: ["Ideias de autoagressão, crises intensas de pânico, incapacidade funcional importante, uso abusivo de álcool/drogas."]};},
  bronquiolite: function(){ return {
    title: "Bronquiolite (bebês/crianças pequenas) — Orientações",
    what: "Infecção viral dos bronquíolos com tosse, chiado e respiração mais rápida.",
    how: [
      "Oferecer líquidos com frequência; fracionar as mamadas/alimentação.",
      "Manter o nariz limpo com soro fisiológico.",
      "Evitar fumaça de cigarro e ambientes fechados."
    ],
    alarm: ["Respiração muito rápida, costelas marcando, gemido, lábios arroxeados, recusa persistente de líquidos, sonolência excessiva."]};},
  mao_pe_boca: function(){ return {
    title: "Doença mão-pé-boca — Orientações",
    what: "Virose com bolhinhas na boca, mãos e pés; costuma ser autolimitada.",
    how: [
      "Oferecer líquidos e alimentos frios/macios para aliviar dor na boca.",
      "Higienizar as mãos, evitar compartilhar utensílios e limpar superfícies.",
      "Controle da dor/temperatura conforme orientação."
    ],
    alarm: ["Desidratação (pouca urina, boca seca), sonolência excessiva, vômitos persistentes, febre que não melhora."]};},
  dermatite_atopica: function(){ return {
    title: "Dermatite atópica — Cuidados diários",
    what: "Inflamação crônica da pele com coceira e ressecamento.",
    how: [
      "Banhos rápidos com água morna; sabonete suave apenas nas áreas necessárias.",
      "Hidratar a pele logo após o banho com creme/loção sem perfume.",
      "Roupas de algodão; evitar lã e calor excessivo; unhas curtas."
    ],
    alarm: ["Feridas com secreção/odor, febre, vermelhidão intensa e dolorosa, falha do tratamento habitual."]};},
  varicela: function(){ return {
    title: "Varicela (catapora) — Orientações",
    what: "Infecção viral com bolhinhas pelo corpo; melhora em 1–2 semanas.",
    how: [
      "Manter unhas curtas; banhos mornos; hidratar a pele; evitar coçar.",
      "Isolamento domiciliar até todas as lesões estarem em crosta.",
      "Hidratação e controle de febre/dor quando necessário (evitar AAS)."
    ],
    alarm: ["Dificuldade para respirar, vômitos persistentes, sonolência excessiva, lesões com pus, febre alta que não melhora."]};},
  sarampo: function(){ return {
    title: "Sarampo — Orientações e prevenção",
    what: "Virose altamente contagiosa com febre, tosse, conjuntivite e manchas pelo corpo.",
    how: [
      "Hidratar-se, repousar, manter ambientes ventilados e higiene das mãos.",
      "Verificar vacinação (tríplice viral) dos contatos domiciliares.",
      "Usar máscara se houver tosse intensa e recomendação de isolamento."
    ],
    alarm: ["Falta de ar, sonolência/confusão, desidratação, febre alta persistente, convulsões."]};}
};

function buildLeafletHTML(data){
  return [
    section("O que é", '<div class="line">'+data.what+'</div>'),
    section("Orientações", data.how.map(function(t){return '<div class="line">'+t+'</div>';}).join('')),
    section("Sinais de alerta – procurar serviço", data.alarm.map(function(t){return '<div class="line">'+t+'</div>';}).join(''))
  ].join('');
}

function render(){
  var age = parseFloat(($("age").value||"0")); if(isNaN(age)) age=0;
  var kg  = parseFloat(($("weight").value||"0")); if(isNaN(kg)) kg=0;
  var key = (($("keyword").value||"").trim().toLowerCase());
  var sel = $("disease") ? $("disease").value : "dengue";

  var map = {
    "dengue":"dengue","geca":"geca","gastro":"geca","gastroenterite":"geca",
    "gripe":"ivas","ivas":"ivas","resfriado":"ivas",
    "sinusite":"sinusite","rinite":"rinite","asma":"asma",
    "drge":"drge","refluxo":"drge","constipacao":"constipacao",
    "hipertensao":"hipertensao","pa":"hipertensao",
    "cefaleia":"cefaleia","enxaqueca":"cefaleia",
    "epistaxe":"epistaxe","sangramento nasal":"epistaxe",
    "entorse":"entorse","abscesso":"abscesso",
    "otite":"otite","pneumonia":"pneumonia",
    "lavagem nasal":"lavagem_nasal","lavagem":"lavagem_nasal",
    "dor abdominal":"dor_abdominal","queimaduras":"queimaduras","queimadura":"queimaduras",
    "ansiedade":"ansiedade_sono","sono":"ansiedade_sono",
    "bronquiolite":"bronquiolite","mao pe boca":"mao_pe_boca","mão-pé-boca":"mao_pe_boca","mao-pé-boca":"mao_pe_boca","maopéboca":"mao_pe_boca",
    "dermatite atopica":"dermatite_atopica","dermatite atópica":"dermatite_atopica",
    "varicela":"varicela","catapora":"varicela","sarampo":"sarampo"
  };
  var keyChoice = map[key] || sel;
  var builder = TEXTS[keyChoice] || TEXTS["dengue"];
  var data = builder(age,kg);

  // Preview
  $("title").textContent = data.title;
  $("leaflet").innerHTML = buildLeafletHTML(data);

  var kpis = data.kpis||[];
  $("kpis").innerHTML = kpis.map(function(x){
    return '<div class="kpi"><div class="l">'+x[0]+'</div><div class="v">'+x[1]+'</div></div>';
  }).join("");

  // Print page
  var d = $("date"); if(d) d.value = todayISO();
  var meta = 'Paciente: <b>'+(($("patient").value)||"____________________")+'</b> • Data: <b>'+todayISO()+'</b>';
  $("p_title").textContent = data.title;
  $("p_meta").innerHTML = meta;

  // Blocks (1 coluna, distribuídos verticalmente para ocupar a página)
  $("pb_what").innerHTML = '<h3>O que é</h3><div>'+('<div class="line">'+data.what+'</div>')+'</div>';
  $("pb_how").innerHTML  = '<h3>Orientações</h3>'+data.how.map(function(t){return '<div class="line">'+t+'</div>';}).join('');
  $("pb_alarm").innerHTML= '<h3>Sinais de alerta – procurar serviço</h3>'+data.alarm.map(function(t){return '<div class="line">'+t+'</div>';}).join('');

  $("p_kpis").innerHTML = (kpis||[]).map(function(x){
    return '<div class="print-kpi"><div class="l">'+x[0]+'</div><div class="v">'+x[1]+'</div></div>';
  }).join("");
}

function attach(){
  ["patient","age","weight","keyword","disease"].forEach(function(id){
    var el = $(id); if(!el) return;
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });
}

document.addEventListener("DOMContentLoaded", function(){
  try{
    if ($("disease") && $("disease").selectedIndex < 0) $("disease").selectedIndex = 0;
    var dt=$("date"); if(dt) dt.value=todayISO();
    render(); attach();
  }catch(e){
    console.error(e);
  }
});
