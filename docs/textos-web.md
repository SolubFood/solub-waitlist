# Textos de solubfood.com, uno por uno

Versión del 29 de noviembre de 2026, tal como está publicada.

Cada texto tiene un **código** (por ejemplo `H1`). Para cambiar uno, dime "cambia H1 por …".

Para cada texto va:
- el **texto exacto** que se ve en la web;
- **por qué lo puse**;
- **qué busca**: la acción que queremos que haga la persona.

Todo lo de la web está en inglés; las explicaciones están en español.

**Objetivos de la página:**
1. Reservar un número de miembro fundador (A$5).
2. Pedir una de las 20 pruebas gratis.
3. Comprar en el drop semanal, desde marzo de 2027.
4. Postular como chef.

Lo que aparece entre `[corchetes]` es un dato que falta y que tú me tienes que pasar.

---

# INICIO (index.html)

## Menú superior (aparece en todas las páginas)

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| M1 | **SolubFood** (logo de texto) | Logo neutral provisional, sin la empanada, para que la marca no represente una sola cultura. | Que la marca se lea como plataforma y no como comida chilena. |
| M2 | **How it works** | Es lo primero que se pregunta alguien que llega desde un reel. | Entender el servicio en pocos segundos. |
| M3 | **My fridge** | Es lo que nos diferencia de la competencia. | Despertar curiosidad y llevar a la demo. |
| M4 | **Chefs** | Las historias son la parte emocional de la marca. | Abrir la historia de Benjamín (evento `story_open`). |
| M5 | **Cook with us** | Público secundario: cocineros. | Postulaciones de chefs (evento `apply_click`). |
| M6 | **FAQ** | Resolver dudas sin escribirnos. | Bajar la desconfianza antes de pagar. |
| M7 | **Reserve your number** (en celular solo **Reserve**) | Botón principal, siempre visible al bajar por la página. | Objetivo 1. Evento `reserve_click`. |

## 1. Hero (lo primero que se ve)

Hay dos versiones para el test A/B. Con `?v=time` se ve la versión A y con `?v=emotion` la versión B. Si el enlace no trae `?v=`, se asigna una al azar y se recuerda.

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| H1-A | **Your memory, always in a fridge.** | El título que pediste: une recuerdo (emoción) y refri (producto). | Detener el scroll y conectar emocionalmente. |
| H1-B | **Food from your country, ready in your fridge.** | La frase de emoción de la marca. | Medir si la emoción convierte más que la versión A. |
| H2-A | **Frozen meals cooked by real chefs, each with the story of where it comes from. Food from your country, ready in your fridge.** | Explica en una línea qué vendemos (congelados), quién cocina (chefs reales) y qué nos diferencia (la historia). | Que se entienda el producto sin bajar. |
| H2-B | **Frozen meals cooked by real chefs, each with the story of where it comes from. Your memory, always in a fridge.** | El mismo subtítulo, cerrando con la otra frase. | Igual que H2-A, para la versión B. |
| H3 | **Reserve your founding number** (botón) | Botón principal. Dice "founding number" y no "sign up" porque el número exclusivo da sensación de escasez. | Objetivo 1. Evento `reserve_click` (where = hero). |
| H4 | **How it works ↓** (enlace) | Opción para quien todavía no está listo para reservar. | Que siga bajando en vez de irse. |
| H5 | **Gold Coast · No subscription · Delivered frozen** | Tres datos que quitan dudas: dónde operamos, que no es suscripción y cómo llega. | Bajar la desconfianza ("¿me van a cobrar todos los meses?"). |
| H6 | El **refri de 2 puertas que se abre solo** en 3 segundos, con las bandejas selladas "SolubFood · Empanadas de Pino · Chile" y "Pastel de Choclo · Chile". Abajo, el texto **Freezer drawer**. | Lo pediste: que todos vean el refri abrirse al entrar. Muestra el producto real: comida envasada, con etiqueta y QR. | Mostrar el producto en vez de explicarlo. |
| H7 | **↻ Open it again** | Permite repetir la animación. | Interacción y juego. Evento `hero_fridge_replay`. |

## 2. El problema

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| P1 | **Sound familiar?** (etiqueta chica) | Invita a identificarse. | Que la persona piense "esto me pasa a mí". |
| P2 | **You get home at 9pm. Your fridge has a lemon and a sauce.** | Tu texto. Es una escena concreta y graciosa que el público vive. | Identificación inmediata con el dolor (tiempo). |
| P3 | **Cooking takes time you don't have.** | Dolor 1: tiempo. | Conectar con la necesidad de tiempo. |
| P4 | **Delivery costs more than it should.** | Dolor 2: dinero. Lo comparamos con el delivery, que es lo que usan hoy. | Que nos vean como alternativa al delivery. |
| P5 | **And nothing tastes like home.** | Dolor 3: emoción. Cierra con la necesidad emocional. | Preparar el terreno para "food from your country". |

## 3. Cómo funciona

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| C1 | **How it works** (etiqueta) | Es el destino del enlace H4 y del menú. | Orientar a quien llega desde el menú. |
| C2 | **Three steps. No subscription.** | Simple, y repite el "sin suscripción", que es la duda más común. | Que parezca fácil y sin compromiso. |
| C3 | **1 · Pick your meals.** — Every plate is cooked by a chef with their own story. | Tu texto. Paso 1: elegir, con la historia de cada chef. | Mostrar que hay elección y personas detrás. |
| C4 | **2 · Fill your fridge.** — We deliver frozen, in your area, on a fixed day. | Tu texto. Paso 2: entrega con día fijo. | Mostrar que la logística es predecible. |
| C5 | **3 · Scan and eat.** — Scan the QR on the label to heat it and read the story behind the plate. | Tu texto. Paso 3: el QR conecta con la historia. | Presentar el QR y la historia como parte de la experiencia. |

## 4. My fridge

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| R1 | **My fridge** (etiqueta) | Nombre del producto digital. | Recordación del nombre. |
| R2 | **Your fridge, mirrored.** | Tu texto. Explica en tres palabras: es una copia de tu refri. | Entender el concepto. |
| R3 | **My fridge is a virtual copy of your real fridge. Meals appear when they arrive and disappear when you scan them to eat. See what's left, how fast you eat, and every country you've tried in your passport. Fill it again whenever you want.** | Tu texto. Cuenta qué hace el refri virtual y el pasaporte. | Generar ganas de tenerlo, lo que lleva a reservar. |
| R4 | **Freezer** / **Fridge · eat within 24 h** | Nombres de los compartimentos. El "24 h" repite la regla de seguridad alimentaria. | Que se aprenda la regla de descongelado. |
| R5 | **Meals appear here when they arrive.** / **Thawed meals wait here.** | Solo se ven si no carga el JavaScript. | Que el componente no quede vacío. |
| R6 | **Move to fridge** / **Scan & eat** (botones de cada bandeja) | Las dos acciones reales del producto: descongelar y comer. | Que la persona juegue con la demo. |
| R7 | **meals in your fridge** / **eaten this week** / **countries tried** | Los tres datos que promete R3. | Mostrar el valor del producto con números. |
| R8 | **Your passport** — Every country you eat gets a stamp. | El pasaporte con sellos (el detalle rosado). | Componente de colección: querer probar más países. |
| R9 | **Next country** (sellos vacíos) | Muestra que vendrán más países. | Expectativa de variedad. |
| R10 | **Open My fridge** / **Fill it again** | Abrir el refri y reiniciar la demo. | Interacción. |
| R11 | **Demo: try "Move to fridge" and "Scan & eat". Your own My fridge opens with your first order.** | Deja claro que es una demostración (no inventamos datos) y que el tuyo llega con el primer pedido. | Honestidad y un motivo para hacer el primer pedido. |

## 5. Chefs

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| F1 | **The chefs** (etiqueta) | Nombre de la sección. | Orientar. |
| F2 | **Every plate has a chef. Every chef has a story.** | Tu texto. Es la promesa central de la marca. | Diferenciarnos de un congelado de supermercado. |
| F3 | **Chefs on SolubFood cook what they love, from where they come from or where they learned it. We tell you who cooked it, whose recipe it is and why it matters.** | Tu texto. Explica el modelo: cada chef cocina lo que quiere, sea de su país o de donde aprendió, y siempre se dice quién y de dónde. | Confianza y transparencia. |
| F4 | **Founding chef** (etiqueta rosada) | Distingue a Benjamín como el primero. | Dar estatus al chef fundador. |
| F5 | **Benjamín Arévalo** — Founding chef · Chile | Nombre, rol y país, en el formato de la etiqueta. | Que se sepa quién cocina. |
| F6 | **SolubFood presents its founding chef: the first chef to sell on SolubFood. He cooks Chilean food, and every plate comes with the story behind it.** `[One line of his own story, to confirm with Benjamín]` | Usa la fórmula de la marca, "SolubFood presents its founding chef", para que SolubFood no parezca una marca chilena. Falta una frase de su historia real. | Abrir su historia. |
| F7 | **Read his story** (botón) | Lleva a la página del chef. | Evento `story_open` y tiempo de lectura (`story_time`). |
| F8 | **Benjamín's plates** — The first plates on SolubFood. Every label says who cooked it, whose recipe it is and where it comes from. | Introduce el carrusel y repite la etiqueta "Cooked by · Recipe from · Country". | Mostrar los platos concretos. |
| F9 | **Sketch · real photo soon** | Avisa que los platos son dibujos provisionales. | Honestidad hasta tener fotos reales. |
| F10 | **Chile · Benjamín's plate** | País y chef de cada plato. | Contexto cultural en el plato, no en la marca. |
| F11 | **Empanadas de Pino** / **Pastel de Choclo** | Nombres originales del plato: el nombre es parte de su historia. | Identidad del plato. |
| F12 | **Cooked by Benjamín Arévalo · Recipe from `[TBC]` · Chile** | La etiqueta obligatoria de cada plato. Falta "Recipe from" (¿receta de quién?). | Transparencia. |
| F13 | **Chile's favourite empanada: beef, onion, egg and olive, baked until golden.** / **A Chilean summer bake: savoury beef and chicken underneath, a sweet corn crust on top.** | El origen del plato (parte 1 de las 6 de la historia), tomado de la receta. | Despertar el antojo. |
| F14 | **Overview** / **Allergens** (pestañas) | Separa lo práctico de lo de salud. | Información sin saturar. |
| F15 | **Inside** · 2 empanadas × 165 g (330 g) / 1 portion · 400 g | Cuánto trae, según la receta. | Que se sepa qué se compra. |
| F16 | **How to heat** · Microwave 1 min 30 s from thawed, then rest 1 min. / Microwave 4 min from thawed, then rest 1 min. | Instrucciones de la receta. | Mostrar que es rápido. |
| F17 | **Keeps** · Up to 2 months frozen. Once thawed in the fridge, eat within 24 hours. Do not refreeze. | Regla de conservación que pediste. | Seguridad alimentaria. |
| F18 | **Allergens** (en negrita) y **Ingredients**, marcados como (draft) | Vienen del documento de recetas y son borradores. | Cumplir con la regla de alérgenos en negrita. |
| F19 | **A$ [TBC]** · **Reserve your number** · **Read the story →** | Precio pendiente, botón de reserva y enlace a la historia de ese plato. | Objetivo 1 y `story_open`. |
| F20 | **More chefs coming in 2027.** | Tu texto. Promete variedad futura. | Que no parezca una marca de un solo chef. |
| F21 | **Do you cook? Apply as a chef →** | Enlace para cocineros. | Objetivo 4 (`apply_click`). |

## 6. Founding members (waitlist)

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| W1 | **Founding members · #1 to #100** | Muestra desde el inicio que son solo 100. | Escasez. |
| W2 | **Be one of the first 100.** | Tu texto. | Urgencia y pertenencia. |
| W3 | **Reserve your founding number for A$5, credited to your first order. Members get each weekly drop 24 hours early and vote for the next dishes.** | Tu texto. Explica el costo (A$5 que vuelven como crédito) y los beneficios. | Que los A$5 no se sientan como un gasto. |
| W4 | **Your own founding number, from #1 to #100** | Beneficio 1: el número. | Exclusividad. |
| W5 | **Each weekly drop, 24 hours early** | Beneficio 2: acceso anticipado. | Valor práctico. |
| W6 | **A vote on the next dishes** | Beneficio 3: participar. | Comunidad, y datos sobre qué platos quiere la gente. |
| W7 | **A$5 back as credit on your first order** | Beneficio 4: el dinero vuelve. | Quitar la barrera del pago. |
| W8 | **[X] of 100 founding numbers left** | Tu contador. Muestra `[X]` hasta tener el número real: nunca inventamos cifras. | Escasez real. |
| W9 | **[X] of 20 free tastings left (first 20 sign-ups only)** | Tu contador de pruebas gratis. | Objetivo 2, con urgencia. |
| W10 | **No subscription. No automatic charges.** | La frase obligatoria de la marca. | Confianza. |
| W11 | **Founding numbers open on 1 February 2027. The first weekly drop is in March 2027.** | Fechas de tu calendario. | Expectativa clara. |
| W12 | Campos: **Name**, **WhatsApp**, **Email (optional, for your receipt)**, **Suburb**, **Country you're from**, **Student or worker?** (Student / Worker / Both), **Allergies (optional)** | Los campos que pediste. Agregué el email como opcional para el recibo de Stripe y la opción "Both" en estudiante o trabajador. | Datos para segmentar y medir. |
| W13 | **I'd like one of the 20 free tastings (first 20 sign-ups only).** | Casilla para la prueba gratis. | Objetivo 2. Evento `tasting_requested`. |
| W14 | **Send me the weekly drop and news by WhatsApp or email.** | Permiso para escribirles: la ley pide consentimiento. | Base de contactos. |
| W15 | **Reserve your founding number** (botón del formulario) | Envía la inscripción. | Evento `signup_submitted`. |
| W16 | **Next step: pay A$5 to lock your number. It is credited to your first order.** `[Refund terms for the A$5: to confirm]` · Privacy | Avisa el siguiente paso antes de enviar. Falta la política de reembolso. | Transparencia antes del pago. |
| W17 | **You're on the list.** — Last step: pay A$5 to lock your founding number. It comes back as credit on your first order. No subscription, no automatic charges. | Mensaje después de inscribirse. | Llevar al pago. |
| W18 | **Pay A$5 and lock my number** (sin Stripe todavía se lee **Payment opens 1 February 2027**) | Botón de pago con Stripe. | Evento `reserve_pay_click`. |
| W19 | **Nothing has been charged. We'll send you the payment link by WhatsApp when it opens.** | Se ve mientras no haya link de Stripe. | Honestidad: no se cobró nada. |
| W20 | **Payment received.** — Your founding number is locked in. We'll send it to you by WhatsApp. Your A$5 is credited to your first order. | Se ve al volver de Stripe con `?reserved=1`. | Confirmación. Evento `reserve_paid`. |

## 7. Postula como chef (bloque negro)

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| A1 | **For chefs** (etiqueta) | Separa este público del cliente. | Orientar a los cocineros. |
| A2 | **Cook your story with us.** | Tu texto. | Atraer a chefs con historia. |
| A3 | **Cook in a licensed kitchen, tell the story behind your food and get paid per plate. We handle the kitchen rules, food safety, packaging, delivery and customers.** | Tu texto. | Que vean que es fácil y que se paga. |
| A4 | **Apply as a chef** (botón) | Lleva a join.html. | Objetivo 4 (`apply_click`). |
| A5 | **Kitchen rules · Food safety · Packaging · Delivery · Customers · You: the food and its story** | Lista visual de lo que hacemos nosotros y lo que hace el chef. | Bajar la barrera de entrada. |

## 8. FAQ

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| Q1 | **Questions** / **Good to know.** | Títulos de la sección. | Orientar. |
| Q2 | **Is it a subscription?** — No. You order when you want. No automatic charges. | Tu texto. Es la duda número uno. | Confianza. |
| Q3 | **How is it delivered?** — Frozen, by our team, on fixed days by area. A$5 on the coast, A$8 further out. `[which suburbs are which: TBC]` | Tu texto. Falta definir las zonas. | Claridad de costos. |
| Q4 | **How long does it last?** — Up to 2 months frozen. Once thawed in the fridge, eat within 24 hours. Don't refreeze. | Tu texto. | Seguridad alimentaria. |
| Q5 | **Where is it cooked?** — In a licensed commercial kitchen in Gold Coast. | Tu texto. Reemplaza al prohibido "homemade". | Confianza y legalidad. |
| Q6 | **What about allergens?** — Every label lists them in bold. | Tu texto. | Seguridad. |
| Q7 | **When does it start?** — Founding numbers open on 1 February 2027. The first weekly drop is in March 2027. | La agregué yo, con tu calendario. | Expectativa. |

## 9. Footer (todas las páginas)

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| Z1 | **SolubFood** · **Your memory, always in a fridge.** | Repite la frase de la marca. | Recordación. |
| Z2 | **Explore:** How it works · Our founding chef · Apply as a chef · About · Terms · Privacy | Navegación secundaria. | Encontrar todo. |
| Z3 | **Contact:** hello@teamsolub.com · Instagram · TikTok `[link TBC]` · WhatsApp `[number TBC]` | Tus canales. Faltan TikTok y WhatsApp. | Contacto directo. |
| Z4 | **SolubFood, Gold Coast, Australia · ABN 71 700 489 661 · ©2026** | El texto que pediste, más el ABN, que es un dato legal. | Legitimidad. |
| Z5 | Aviso de cookies: **We use analytics to see where visitors come from.** · Decline · Accept | Plausible solo mide si la persona acepta. | Cumplir con la privacidad. |

---

# PÁGINA DEL CHEF (kitchen.html)

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| K1 | **SolubFood presents its founding chef,** / **Benjamín Arévalo.** | La fórmula exacta que pediste. | Que la marca sea la plataforma y Benjamín, el chef. |
| K2 | **Founding chef · Chile** | Rol y país. | Contexto. |
| K3 | **The first chef to sell on SolubFood. He cooks Chilean food, and every plate comes with its story: where it comes from, what it means to him and how to eat it.** | Resume quién es y anuncia la estructura de la historia. | Que siga leyendo (mide `story_time`). |
| K4 | `[His story: where he grew up, who taught him to cook, why he cooks. To write with Benjamín.]` | Falta su historia real. | — |
| K5 | Botones **Empanadas de Pino** / **Pastel de Choclo** | Atajos a cada plato. | Navegación. |
| K6 | **His plates** | Título de los platos. | Orientar. |
| K7 | Por plato, las 6 partes: **Origin** (escrito), **Benjamín's connection** `[TBC]`, **The moment** `[TBC]`, **What makes it special** (escrito), **How to eat it** (escrito, con lo que falta en `[ ]`) e **In his words** `["A line from Benjamín"]` | La historia en 6 partes que definiste. La conexión del chef tiene que ser siempre verdadera, por eso no la inventé. | El corazón emocional de la marca. |
| K8 | **Inside · Keeps · The tray · Allergens (draft) · Ingredients (draft)** | Datos de la receta y del envase. | Información práctica. |
| K9 | **A$ [TBC]** · **Reserve your founding number** | Precio pendiente y el botón principal. | Objetivo 1. |
| K10 | **More chefs coming in 2027.** — Each one with their own food and their own story. Apply as a chef | Cierre con la promesa de variedad, más el enlace para postular. | Objetivos 1 y 4. |

# POSTULA COMO CHEF (join.html)

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| J1 | **Apply as a chef** / **Cook your story with us.** | Tu texto. | Atraer chefs. |
| J2 | **Cook in a licensed kitchen, tell the story behind your food and get paid per plate. We handle the kitchen rules, food safety, packaging, delivery and customers.** | Tu texto. | Que vean que es fácil. |
| J3 | **Cook what you love: from where you come from, or where you learned it** | Las reglas del modelo. | Abrir la puerta a chefs de todos los países. |
| J4 | **Your name and your story on every label** | Lo que gana el chef: reconocimiento. | Motivación. |
| J5 | **Paid per plate** `[rate and terms: TBC]` | Falta la tarifa. | Motivación económica. |
| J6 | **A licensed commercial kitchen in Gold Coast** | Quitamos la barrera de no tener cocina. | Que postulen sin cocina propia. |
| J7 | **We read every application and reply by WhatsApp or email.** | Expectativa de respuesta. | Confianza. |
| J8 | Campos: **Name**, **What you cook**, **Your story with that food**, **Your cooking experience**, **Email**, **WhatsApp (optional)** | Los campos que pediste. Separé el contacto en email y WhatsApp. | Evaluar a cada chef y su historia. |
| J9 | **Apply as a chef** (botón) / **Thanks, we've got it.** — We'll read your story and get back to you by WhatsApp or email. | Enviar y confirmar. | Evento `apply_submitted`. |

# ABOUT (about.html)

| Código | Texto | Por qué lo puse | Qué busca |
|---|---|---|---|
| B1 | **Your memory, always in a fridge.** (título) | La frase de la marca. | Recordación. |
| B2 | **SolubFood is a Gold Coast platform for frozen meals cooked by chefs with their own story. It's for international students and workers who don't have the time, or the energy, to cook.** | Define el modelo nuevo y al público. | Que se entienda qué es SolubFood. |
| B3 | **How it's different** — Each chef cooks what they love… label says who cooked it, whose recipe it is and which country… the QR tells the story. | La diferencia: chefs, etiqueta y QR. | Diferenciación. |
| B4 | **Meals are cooked in a licensed commercial kitchen… delivered frozen on fixed days by area… No subscription. No automatic charges.** | Lo práctico y la frase obligatoria. | Confianza. |
| B5 | **Our founding chef** — SolubFood presents its founding chef, Benjamín Arévalo… He cooks Chilean food. Read his story. | Presenta a Benjamín con la fórmula de la marca. | `story_open`. |
| B6 | **Talk to us** — hello@teamsolub.com · SolubFood, Gold Coast, Australia | Contacto. | — |

---

## Datos que faltan (los `[ ]`)

1. F6: una frase de la historia de Benjamín.
2. K4 y K7: su historia y, por plato, su conexión con él, el momento, cómo comerlo y su frase.
3. F12: "Recipe from" de cada plato.
4. Precios (F19 y K9).
5. Contadores W8 y W9.
6. Política de reembolso de los A$5 (W16).
7. Zonas de envío (Q3).
8. Tarifa por plato para chefs (J5).
9. TikTok y WhatsApp (Z3).
