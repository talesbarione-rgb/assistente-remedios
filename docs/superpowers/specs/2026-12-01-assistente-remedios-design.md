# Desenho do produto — Assistente de remédios para idosos no WhatsApp

2026-12-01

> Cópia em markdown do documento aprovado no Claude Docs: https://claude.ai/artifact/6EFjuAxR6hpRqSHucYirsk. Em caso de divergência, vale o documento original.

## Resumo

Um assistente no WhatsApp que lembra o idoso de tomar os remédios, confirma a tomada e avisa a família quando algo foge do normal. Também ajuda o idoso a reconhecer golpes. Quem compra e cadastra é a família; o idoso só conversa pelo WhatsApp que já usa.

- **Para quem:** filhos e filhas que cuidam dos pais idosos, inclusive à distância, e os próprios idosos.
- **Por quê:** quase todo idoso toma remédio de uso contínuo, muitos tomam vários, e o WhatsApp é o canal que eles já usam e preferem. Já existem serviços parecidos no Brasil (veja "Quem já faz isso"); a aposta é fazer melhor no respeito ao idoso, na cuidadora por turno e no verificador de golpes.
- **A promessa:** fácil para o idoso e tranquilizador para a família, sempre com respeito.
- **Como ganha dinheiro:** assinatura mensal paga pela família, só no cartão, com plano básico e plano Plus.
- **Como vende:** anúncios para os filhos, com 7 dias grátis.
- **Como é construído:** código próprio feito com IA, na mesma base do app da Priscila, num servidor sempre ligado, usando o WhatsApp oficial para empresas.

## Objetivos, o que fica de fora e o que seria fracasso

O sucesso se mede em vendas: R$ 5 mil por mês de receita, o que dá cerca de 170 famílias no plano básico. O fracasso, nas suas palavras, é não haver vendas.

**Objetivos**

- Famílias pagando e ficando: a meta da entrevista era R$ 5 mil por mês em 6 meses. Com R$ 1.500 por mês em anúncios, o ritmo previsto leva cerca de 10 meses; para chegar em 6, é preciso mais verba ou um custo menor por família.
- Idoso tomando os remédios no horário, sem esforço.
- Família tranquila, sabendo só o que precisa saber.

**Números acompanhados toda semana (proposta minha)**

| Número | Para que serve | Alvo inicial |
| --- | --- | --- |
| Custo de anúncio por família pagante | Diz se os anúncios se pagam | Abaixo de R$ 90 (3 meses de assinatura) |
| Testes grátis que viram assinatura | Diz se o produto convence em 7 dias | A medir no primeiro mês |
| Cancelamentos por mês | Diz se a família continua vendo valor | A medir no primeiro mês |
| Doses confirmadas pelo idoso | Diz se o idoso está usando de verdade | A medir no primeiro mês |

**Fica de fora da primeira versão**

- Aplicativo para baixar: tudo acontece no WhatsApp e numa página de cadastro.
- Pix e boleto: só cartão.
- Leitura automática da receita pela IA.
- Integração com farmácias, médicos ou hospitais, e venda para empresas.
- Outros países.

**O que seria fracasso, mesmo com tudo funcionando**

- Não haver vendas (de você).
- O assistente sugerir ou mudar doses, ou falar como médico.
- Tratar o idoso como criança ou faltar com respeito ao idoso ou à família.
- Encher a família de mensagens.
- Um lembrete deixar de sair sem que ninguém perceba, ou dados de saúde vazarem (esses dois são propostas minhas).

## Quem usa e como falar com cada um

São três papéis: a família compra, cadastra e acompanha; o idoso recebe os lembretes e responde; a cuidadora, quando a família cadastra, recebe os mesmos lembretes no horário de trabalho dela, como reforço. Tudo com respeito, com todos.

| Quem | O que faz | Por onde |
| --- | --- | --- |
| Idoso (o assistido) | Aceita o serviço na primeira mensagem, recebe os lembretes, responde "Tomei" por botão ou por áudio, encaminha mensagens suspeitas para checar golpe | Só o WhatsApp que já usa |
| Responsável da família | Assina e paga no cartão, cadastra o idoso, os remédios e as cuidadoras, aprova a lista, recebe avisos e o resumo semanal | Página de cadastro e WhatsApp |
| Outros familiares (até 3, proposta minha) | Recebem os avisos que o responsável escolher | WhatsApp |
| Cuidadora (até 2, opcional) | Recebe os lembretes no horário de trabalho dela, confirma "Ela tomou" ou "Ele tomou", recebe o aviso de remédio acabando | WhatsApp |

**Regras de tom para todas as mensagens**

- Respeito sempre, com o idoso e com a família (de você).
- Chamar o idoso pelo nome e pela forma de tratamento que a família cadastrar ("Dona Maria", "Seu João" ou só o nome). Nada de "vovô", "vovó" ou diminutivos, a menos que a família peça.
- Frases curtas e claras, áudio com voz calma e um pouco mais lento que o normal.
- Nunca sugerir nem mudar dose, nem falar como médico. Dúvida sobre o remédio: "vale perguntar ao seu médico".
- Se o idoso disser algo que pareça urgência (dor no peito, falta de ar, queda), a resposta orienta ligar para o 192 e avisa a família na hora (proposta minha).
- Avisos à família sem alarmismo: dizem o que aconteceu e o que dá para fazer.
- O assistente tem um nome próprio e simpático. "Lia" é provisório, e o nome final vem junto com a marca.
- Com a cuidadora, tom cordial e direto, de colega de trabalho: chamar pelo nome dela e falar do idoso pelo nome e pelo tratamento cadastrados.

## Como funciona no dia a dia

A primeira versão tem oito partes: assinatura e cadastro, lembrete, aviso à família, remédio acabando, resumo semanal, mudança de receita, verificador de golpes e cancelamento. O plano Plus acrescenta consultas e exames. A cuidadora entra como reforço opcional, descrita logo depois da lista.

1. **Assinatura e cadastro (família)**
   1. Na página, a família escolhe o plano e cadastra o cartão. São 7 dias grátis, e a primeira cobrança acontece no 8º dia.
   2. Num formulário, informa: nome do idoso e como ele gosta de ser chamado, WhatsApp, cidade (para o fuso horário), até 3 familiares, e cada remédio com nome e dose como estão na receita, horários e quantidade por caixa. A foto da receita é opcional, só para a família conferir.
   3. A família vê o resumo e aprova. Quem digita e aprova a lista é a família, não a IA nem você (proposta minha, para não tomar seu tempo).
   4. A família recebe um link de ativação e o encaminha ao idoso pelo WhatsApp dela. Ele toca no link e envia a mensagem pronta "Quero ativar meus lembretes". Assim é o próprio idoso quem pede para receber mensagens, como a Meta exige (proposta minha).
   5. O idoso recebe a apresentação, com o que o serviço faz e quem vai ver os dados, e o botão "Aceito". Sem aceite em 48 horas, a família é avisada para conversar com ele; sem aceite em 14 dias, os dados são apagados.
2. **Lembrete (idoso)**
   1. No horário, chega um texto curto com os remédios daquele horário e os botões "Tomei" e "Lembrar em 15 min". Se o idoso respondeu nas últimas 24 horas, chega também um áudio com o mesmo texto: o WhatsApp não aceita áudio nas mensagens prontas que a empresa envia fora desse prazo.
   2. O idoso pode responder pelo botão, escrevendo ("tomei", "sim") ou por áudio. Se o áudio não for claro, o assistente pergunta de novo, de forma simples.
   3. Adiar conta como resposta. Depois do segundo adiamento, o lembrete vem só com "Tomei".
   4. Se ele disser que não vai tomar ou que o remédio acabou, o assistente agradece sem insistir e avisa a família na hora (proposta minha).
3. **Aviso à família**
   - Se nem o idoso nem a cuidadora (no horário dela) responderem a um lembrete em 30 minutos, os familiares recebem um aviso com o botão "Ligar para ela" ou "Ligar para ele". Quem resolver marca "Resolvido".
   - Mensagem que não chega ao celular do idoso (aparelho desligado, sem internet) conta como sem resposta.
   - A família escolhe se quer receber também a confirmação de cada dose. O padrão é não receber, para não encher de mensagens.
4. **Remédio acabando**
   - A conta é a quantidade cadastrada menos as doses confirmadas. Faltando 7 dias, a família e o idoso são avisados. Quando a família marca "Comprei", a contagem recomeça.
5. **Resumo semanal (família)**
   - Todo domingo: doses confirmadas na semana, horários mais esquecidos e remédios perto de acabar.
6. **Mudança de receita**
   - A família edita na página e aprova de novo. O idoso recebe um aviso curto do que muda e a partir de quando, sem nenhum comentário sobre o tratamento.
7. **Verificador de golpes (idoso)**
   - O idoso encaminha a mensagem, a imagem, o áudio ou o link suspeito. Em até 1 minuto, recebe uma resposta simples: "parece golpe", "pode ser golpe" ou "não achei sinal de golpe", com o motivo e o que fazer (não pagar, não clicar, ligar para o banco pelo número do cartão).
   - O assistente nunca garante que algo é seguro. Quando parece golpe, a família é avisada, se tiver escolhido isso.
   - Até 30 checagens por mês por idoso, para segurar o custo da IA (proposta minha).
8. **Cancelamento**
   - A qualquer momento, pela página, sem multa. O idoso recebe uma mensagem de despedida.
   - Se o próprio idoso pedir para parar, os lembretes param na hora e a família é avisada.
9. **Plano Plus: consultas e exames**
   - A família cadastra data, hora, local e o preparo que o médico ou o laboratório passou (por exemplo, jejum). O idoso recebe lembretes na véspera e no dia, e a família recebe uma cópia.

**Cuidadora (reforço, opcional)**

- A família cadastra até 2 cuidadoras (por exemplo, a do dia e a folguista), com nome, WhatsApp e os dias e horários de trabalho de cada uma.
- Cada cuidadora ativa pelo próprio link, como o idoso, porque a Meta exige que cada pessoa concorde em receber mensagens. Sem ativação, ela não recebe nada.
- Antes de ela começar, o idoso é avisado de quem passa a ver os lembretes e confirma.
- Dentro do horário dela, recebe o mesmo lembrete, com o nome do idoso ("Hora do remédio da Dona Maria: Losartana 50 mg") e os botões "Ela tomou" (ou "Ele tomou") e "Lembrar em 15 min". Fora do horário, nada chega.
- Basta um dos dois confirmar. Se a cuidadora confirmar, o idoso não recebe mais nada daquele horário.
- Ela também recebe o aviso de remédio acabando. O resumo semanal e o histórico ficam só com a família.
- A família remove a cuidadora quando quiser; ela para de receber na hora e recebe uma mensagem de agradecimento.
- Entra nos dois planos, sem cobrança à parte.

## Fluxo de um lembrete

_[Diagrama no documento original: fluxo de um lembrete · 6 passos, 1 decisão]_

"Tomei" vale por botão, por escrito ou por áudio. Adiar conta como resposta, então o relógio dos 30 minutos recomeça a cada lembrete; depois do segundo adiamento, o lembrete vem só com "Tomei".

## Quem já faz isso

Já existem pelo menos seis serviços brasileiros de lembrete de remédio pelo WhatsApp com aviso à família. Eu não tinha checado isso antes de escrever o resumo; esta seção corrige.

| Serviço | O que oferece | Preço |
| --- | --- | --- |
| [Remedinho](https://remedinho.app/) | Lembrete, aviso à família quando a dose não é confirmada, controle de estoque, cuidador nos planos maiores | R$ 19,90 (sem cuidador) a R$ 69,90 por mês; 5 dias grátis sem cartão |
| [Tia Médica](https://www.tiamedica.com/) | Lembretes de remédios e consultas, confirmação por texto ou áudio, aviso à família | Grátis, em piloto |
| [Sara](https://www.sara.com.br/noticias/lembrar-remedio-familiar) (EMS) | Lembretes de remédio pelo WhatsApp | Não verificado |
| [LembreVó](https://lembrevo.com/) | Áudio, foto do remédio, alerta a cuidadores | Não verificado; o endereço hoje redireciona para outro site |
| [MeLembraZap](https://melembrazap.com/blog) | Lembretes com áudio | 7 dias grátis; preço não verificado |
| [BemViver60+](https://bemviver60mais.com.br/) | Remédios, compromissos, família, emergência com um toque | 3 dias grátis; preço não verificado |

**O que dá para ver de fora**

Só as páginas públicas: não dá para saber quantos clientes cada um tem, quanto fatura nem como o produto funciona por dentro. Com essa ressalva, a maioria parece pequena e em fase inicial, e nenhum mostra número de clientes.

- **Remedinho:** o mais organizado, com planos claros. O aviso a quem cuida só existe nos planos com cuidador; áudio e golpes não aparecem na página; não diz quem é a empresa por trás (só "28FK") nem se usa a API oficial.
- **Tia Médica:** piloto gratuito; o negócio parece ser vender consultas com médicos parceiros depois. Registrada como Inova Simples, em Jundiaí, sem equipe identificada. O aceite é bem feito: convite, aceite e saída a qualquer momento.
- **Sara (EMS):** o lembrete é um recurso secundário de uma plataforma de bulas, só na web. Empresa grande, mas sem foco na família.
- **BemViver60+:** site feito no Lovable, ferramenta que monta sites com IA; parece projeto individual e recente.
- **LembreVó:** o endereço redireciona para outra empresa; pode ter fechado ou mudado de rumo.
- **MeLembraZap:** mistura lembretes e controle de gastos; sem foco em idosos.

**O que já existe e não nos diferencia**

Lembrete em áudio, controle de estoque, aviso à família quando a dose não é confirmada e lembrete de consultas.

**Onde propomos diferente**

1. **Cuidadora por turno:** não aparece em nenhuma página uma cuidadora que recebe só no horário de trabalho dela e pode confirmar a dose. No Remedinho, quem cuida recebe o aviso, num plano mais caro.
2. **Respeito ao idoso como marca:** os nomes da concorrência ("LembreVó", "Remedinho", "Tia") puxam para o diminutivo e o familiar. A regra de nunca infantilizar pode atrair o idoso que não gosta de ser tratado como "vovô" (hipótese a testar nos anúncios).
3. **Verificador de golpes:** nenhuma página oferece. Mas o próprio WhatsApp está testando um [aviso automático de golpe](https://canaltech.com.br/apps/nova-ia-do-whatsapp-comeca-a-alertar-usuarios-sobre-tentativas-de-golpe) e uma [função de lembretes pela Meta AI](https://tecnoblog.net/noticias/whatsapp-deve-ganhar-funcao-que-usa-a-meta-ai-para-te-enviar-lembretes/), então a plataforma pode engolir partes do produto.

**Conclusão**

O mercado não está fechado: os concorrentes parecem frágeis e nenhum domina. Mas as diferenças são de detalhe e de marca, não algo que ninguém faz. Quem vencer provavelmente vai ser quem conseguir clientes mais baratos com anúncio, não quem tiver o produto mais completo.

**Próximos passos antes de construir**

- Testar o Remedinho (5 dias grátis, sem cartão) e a Tia Médica (grátis) pelo seu próprio WhatsApp: tom das mensagens, facilidade para o idoso e onde falham.
- Página de espera com anúncios por duas semanas, para medir o custo por família interessada (só com sua autorização para gastar).

## Planos, preço e como vender

São dois planos mensais pagos só no cartão, com 7 dias grátis, vendidos por anúncios para os filhos.

| Plano | Inclui | Preço por idoso |
| --- | --- | --- |
| Básico | Lembretes em áudio e texto, resposta por botão ou áudio, aviso à família, cuidadora como reforço, remédio acabando, resumo semanal e verificador de golpes | R$ 29,90 por mês |
| Plus | Tudo do básico, mais lembretes de consultas e exames | R$ 39,90 por mês |

- **Pagamento:** só cartão, com cobrança mensal automática (de você). Cancela quando quiser, sem multa.
- **Custo por idoso (estimativa minha):** cada mensagem de lembrete custa R$ 0,035 no WhatsApp oficial; com 3 horários por dia são cerca de R$ 3 por mês, e mais R$ 3 se houver cuidadora. Somando áudios, avisos e o uso da IA, o custo deve ficar entre R$ 5 e 11 por mês, o que ainda deixa margem nos dois planos.
- **Anúncios (de você; os detalhes são propostas minhas):**
   - Instagram e Facebook, com vídeo de tela mostrando a conversa (o lembrete, o "Tomei", o aviso para a filha), sem ninguém aparecer. Público: filhos e filhas de cerca de 35 a 60 anos.
   - Google, para quem já procura uma solução ("lembrete de remédio para idoso", "como lembrar meus pais de tomar remédio").
   - Verba de R$ 1.500 por mês, começando menor no primeiro teste.
- **A conta que decide:** cada família pagante precisa custar menos de R$ 90 em anúncio. Abaixo disso, vale aumentar a verba; acima, mudar anúncio, página ou preço antes de gastar mais.
- **Marca:** anônima, sem seu nome nem CRM. Não oferecer aos seus próprios pacientes, para não misturar com a prática médica.

## Caminhos considerados para construir

Você escolheu o código próprio feito com IA, porque o lembrete chegar na hora certa é a promessa principal, e um agendador próprio falha menos que blocos encadeados.

| Caminho | A favor | Contra | Decisão |
| --- | --- | --- | --- |
| Plataforma de chatbot pronta | Começa mais rápido | Horários por pessoa, áudio e golpes com IA ficam difíceis; mensalidade cresce com o volume; fica preso à plataforma | Descartado |
| Automação por blocos (ferramentas como n8n) | Mais rápido que código; barato | Com centenas de idosos, cada um com horários e avisos próprios, os fluxos ficam confusos e um lembrete pode falhar sem ninguém perceber | Descartado |
| **Código próprio feito com IA, na base do app da Priscila** | Mais confiável no horário; custo por família mais baixo; você já conhece a base | Mais trabalho: cerca de 6 a 8 semanas no seu ritmo, contra 4 a 5 dos blocos | **Escolhido** |

Com áudio e golpes já na primeira versão e a pausa de fim de ano, as primeiras famílias pagantes devem ficar para fevereiro de 2027.

## Como é construído

São nove partes. O coração é o agendador, que precisa enviar cada lembrete na hora e avisar você se algo falhar.

| Parte | O que faz | Escolha | Quem decidiu |
| --- | --- | --- | --- |
| Página e área da família | Venda, assinatura, cadastro do idoso e dos remédios, edição, preferências de aviso, cancelamento | Mesma base do app da Priscila | Você |
| Banco de dados | Famílias, idosos, remédios, horários, doses confirmadas, avisos, checagens de golpe e consentimentos | PocketBase, como no app da Priscila | Você |
| Agendador | A cada minuto, vê os lembretes que vencem, envia, controla adiamentos e dispara o aviso dos 30 minutos; continua de onde parou se o servidor reiniciar | Código próprio | Você |
| WhatsApp oficial | Envia lembretes e avisos com botões e recebe as respostas, num número da marca | API oficial da Meta, com mensagens de utilidade aprovadas | Eu (é o único jeito permitido de enviar em escala) |
| Voz | Transforma o texto do lembrete em áudio e transcreve as respostas faladas | Serviços de IA de voz em português; escolha pelo custo e pela naturalidade | A critério de quem constrói |
| IA de conversa e golpes | Entende respostas soltas ("já tomei", "ainda não"), analisa mensagens suspeitas e segue as regras de tom | Um modelo de IA com instruções fixas, contrato que não usa os dados para treino e o mínimo de dados enviados | Eu |
| Pagamento | Cobra o cartão todo mês, avisa o sistema quando um pagamento falha ou é cancelado e emite a nota fiscal | Asaas ou Stripe; preferência pelo Asaas, que também emite nota fiscal | Eu |
| Hospedagem | Mantém tudo no ar 24 horas, com cópia diária dos dados | Servidor sempre ligado na sua conta da Hostinger | Eu |
| Painel do dono (você) | Mostra envios que falharam, idosos que não aceitaram, cancelamentos e custo do mês; manda alerta para você se o agendador parar | Página simples de administração | Eu |

## Regras e restrições

Cinco frentes limitam o que o produto pode fazer: WhatsApp, LGPD, sua posição como médico, Anvisa e a empresa. Nada aqui substitui a revisão de um advogado e de um contador.

**WhatsApp (Meta)**

- Só a API oficial. Ferramentas não oficiais, que imitam o WhatsApp Web, arriscam o bloqueio do número, e um número bloqueado derruba todos os lembretes de uma vez.
- Mensagens que a empresa inicia precisam ser modelos aprovados pela Meta. Os lembretes entram como "utilidade". Desde 1º de outubro de 2026, cada modelo de utilidade entregue é cobrado, mesmo dentro da janela de 24 horas: cerca de R$ 0,035 por mensagem no Brasil.
- A própria pessoa precisa concordar em receber as mensagens. Por isso o primeiro contato parte do idoso, e de cada cuidadora, pelo link de ativação, e nunca de uma mensagem nossa para um número que só a família informou.
- A Meta reclassifica modelos: um lembrete com tom de venda pode virar "marketing" e custar cerca de 9 vezes mais (R$ 0,32). Lembrete nunca leva oferta.
- Para usar a API, a empresa passa pela verificação da Meta, que no Brasil aceita cartão CNPJ, contrato social ou certificado de MEI. O nome exibido no WhatsApp precisa ter relação com a empresa.

**LGPD**

- A lista de remédios é dado de saúde, um dado sensível. Fora as exceções do artigo 11, que não se aplicam aqui, só pode ser tratada com o consentimento do titular (o idoso) ou do responsável legal, dado de forma específica e destacada.
- O aceite do idoso vem num texto curto e separado: quais dados, para quê e quem vê (os familiares e as cuidadoras cadastrados). Cada aceite fica registrado com data e hora. Se a família incluir uma cuidadora depois, o idoso confirma de novo antes de ela começar a receber.
- Até o aceite, os dados digitados pela família ficam guardados sem uso. Sem aceite em 14 dias, são apagados. Depois de um cancelamento, são apagados em 30 dias (propostas minhas).
- Dados guardados com criptografia, acesso só seu, e o mínimo possível enviado à IA (sem nome completo nem telefone).
- Política de privacidade e termos de uso escritos ou revisados por advogado antes da primeira venda.
- Idoso que não consegue aceitar sozinho fica fora da primeira versão (veja a última seção).

**Você como médico**

- O produto não faz ato médico: não orienta dose, não interpreta sintomas, não substitui consulta. Isso fica escrito nos termos e na apresentação ao idoso.
- Diante de sinais de urgência, a resposta é fixa (ligar para o 192 e avisar a família), sem avaliar sintomas.
- Fica escrito que não é serviço de emergência: um lembrete pode não chegar se o celular estiver desligado ou sem internet.
- Marca sem seu nome nem CRM, e o produto não é oferecido aos seus pacientes, para não misturar com a sua prática (proposta minha).

**Anvisa**

- Software que funciona como dispositivo médico precisa ser regularizado na Anvisa pela RDC 657/2022. Um lembrete que só repete o horário cadastrado pela família, sem calcular dose nem interpretar dados clínicos, tende a ficar fora. Esse é mais um motivo para o assistente nunca sugerir nem mudar dose.
- Se um dia o produto ler receitas com IA, sugerir algo clínico ou acompanhar sinais vitais, reavaliar antes de lançar.

**Empresa**

- É preciso um CNPJ: para a verificação da Meta, para a cobrança recorrente e para a nota fiscal.
- MEI não é possível para quem é sócio, titular ou administrador de outra empresa, mesmo inativa.
- Sugestão: uma empresa nova só do produto (sociedade limitada de um sócio só), no Simples Nacional, com atividade de software. O imposto começa em 15,5% da receita e pode cair para 6% se folha e pró-labore somarem pelo menos 28% da receita (o Fator R). O contador decide o enquadramento.
- Abrir em dezembro: a verificação da Meta leva alguns dias e só começa com o CNPJ ativo.

## Quando está pronto e as escolhas que foram minhas

Esta seção diz quando a primeira versão pode ir para os anúncios, o que fica a critério de quem constrói e quais decisões eu tomei sem você, para você conferir.

**A primeira versão está pronta quando (proposta minha)**

- Cada lembrete sai em até 1 minuto do horário, inclusive depois de o servidor reiniciar.
- O aviso à família sai 30 minutos depois de um lembrete sem resposta, e mensagem não entregue conta como sem resposta.
- "Tomei" é entendido por botão, por escrito e por áudio; o áudio, em pelo menos 9 de 10 testes com vozes de idosos.
- O verificador de golpes responde em até 1 minuto.
- Cartão recusado ou cancelamento mudam a assinatura sozinhos, sem você mexer.
- Você recebe um alerta se o agendador parar ou se os envios começarem a falhar.
- Uma semana de teste com 3 a 5 idosos conhecidos, sem nenhum lembrete perdido, antes de ligar os anúncios.

**Fica a critério de quem constrói** (não muda o que a família e o idoso veem)

- Linguagem de programação, bibliotecas e estrutura do banco.
- O serviço de voz e o modelo de IA, dentro das regras de custo e privacidade.
- O texto exato de cada mensagem, seguindo as regras de tom.
- O desenho das páginas.

**Escolhas que foram minhas: confira**

1. **Idoso que não consegue aceitar sozinho** (com demência avançada, por exemplo) fica fora da primeira versão; atender pelo curador, com documento de curatela, fica para depois. É a escolha mais importante para você conferir: esse grupo é uma parte grande de quem precisa de lembretes, mas aceitar o curador exige conferir documentos e muda o cadastro.
2. O primeiro contato parte do idoso, pelo link de ativação que a família encaminha.
3. Preços de R$ 29,90 e R$ 39,90, com 7 dias grátis.
4. Aviso aos 30 minutos, até 2 adiamentos, até 3 familiares e confirmação de cada dose desligada por padrão.
5. "Não vou tomar" ou "acabou" avisam a família na hora; sinais de urgência recebem a resposta fixa do 192.
6. Rotinas aceitas na primeira versão: todo dia ou em dias da semana escolhidos. Remédio "se precisar" não tem lembrete.
7. Uma família pode cadastrar mais de um idoso, cada um com sua assinatura. Só o responsável edita a lista de remédios.
8. Cartão recusado: 7 dias de lembretes normais, com avisos à família; depois, pausa, com uma mensagem educada ao idoso.
9. Até 30 checagens de golpe por mês por idoso.
10. Dados apagados em 14 dias sem aceite e em 30 dias após o cancelamento.
11. Atendimento às famílias por e-mail, com respostas prontas para as dúvidas comuns; você responde o resto nas suas sessões da semana.
12. Asaas na cobrança, servidor sempre ligado na Hostinger e um painel só seu.
13. "Lia" é provisório. O nome da marca precisa estar escolhido antes da verificação na Meta, porque é ele que aparece no WhatsApp do idoso.
14. A cuidadora como reforço é decisão sua; os detalhes são meus: até 2, só no horário de trabalho dela, botões "Ela tomou" e "Lembrar em 15 min", recebe o aviso de remédio acabando mas não o resumo, sem cobrança à parte, e o idoso confirma de novo quando uma cuidadora é incluída.

## Fontes

- [Pricing on the WhatsApp Business Platform (Meta)](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- [WhatsApp Business Platform pricing, explained (Courier): a mudança de 1º de outubro de 2026](https://www.courier.com/guides/whatsapp-pricing)
- [Documentos aceitos na verificação da Meta no Brasil (Nuvemshop)](https://atendimento.nuvemshop.com.br/pt_BR/configure-seu-assistente/como-verificar-o-meu-negocio-na-meta-para-usar-o-nuvem-chat)
- [Quem já tem uma empresa pode abrir MEI? (Contábeis)](https://www.contabeis.com.br/noticias/55125/quem-ja-tem-uma-empresa-pode-abrir-mei/)
- [Quem é sócio de outra empresa pode ser MEI? (Jornal Contábil), com o artigo 18-A da LC 123/2006](https://jornalcontabil.com.br/noticia/quem-e-socio-de-outra-empresa-pode-ser-mei/)
- [Simples Nacional para software: Anexo III ou V? (Agilize)](https://agilize.com.br/artigos/simples-nacional-para-software)
- [Dados sensíveis na LGPD: bases legais e cuidados (Confidata)](https://confidata.com.br/blog/dados-sensiveis-lgpd-bases-legais-cuidados)
- [Perguntas e respostas sobre a RDC 657/2022 (Anvisa)](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file)
- [Marco regulatório de softwares médicos entra em vigor (Mattos Filho)](https://www.mattosfilho.com.br/unico/marco-regulatorio-softwares/)
