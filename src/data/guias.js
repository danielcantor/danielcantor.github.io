// Guías: artículos prácticos que responden búsquedas reales (las de Search Console).
// Cada una genera su página en /guias/<slug>/. Por ahora solo en español: apuntan a Argentina.
//
// El texto de los bloques admite un formato mínimo: **negrita**, `código` y [texto](url).
// Los links que empiezan con / son internos.
//
// Tipos de bloque: { p }, { ul: [...] }, { ol: [...] }, { codigo, lenguaje },
// { nota: { titulo, texto } } y { tabla: { titulo, columnas: [...], filas: [[...], ...] } }.
//
// `trabajo` (slug de un caso) y `servicio` (id de servicio) son opcionales: la guía los enlaza
// y aparece en la página de ese caso y de ese servicio. `cta` es el cierre de la página.

export const guias = [
  {
    slug: 'cuotas-mercado-pago-woocommerce',
    seoTitle: 'Mostrar cuotas de Mercado Pago en WooCommerce',
    seoDescription:
      'Tres formas de mostrar las cuotas de Mercado Pago en la ficha de producto de WooCommerce: plugin, código o plugin a medida. Con ejemplo y normativa.',
    corto: 'Cuotas de Mercado Pago en WooCommerce', // Para las migas de pan.
    categoria: 'E-commerce · WooCommerce',
    h1: ['Cómo mostrar las cuotas de Mercado Pago ', 'en WooCommerce'],
    bajada:
      'Con la configuración estándar, el cliente ve cuánto paga por cuota recién en el checkout. Te explico tres formas de mostrarlo en la ficha de producto, cuándo conviene cada una y qué tenés que informar sí o sí.',
    publicado: '2026-12-09',
    // Caso y servicio relacionados (slug del caso e id del servicio).
    trabajo: 'calculadora-cuotas-mercado-pago',
    servicio: 'ecommerce',
    cta: {
      titulo: '¿Querés las cuotas a la vista en tu tienda?',
      bajada: 'Contame cómo vendés hoy y te digo qué opción te conviene. El diagnóstico es gratis.',
      whatsapp: 'Hola Daniel, leí tu guía de cuotas de Mercado Pago en WooCommerce y quería hacerte una consulta.',
    },
    secciones: [
      {
        id: 'respuesta-corta',
        titulo: 'La respuesta corta',
        bloques: [
          {
            p: 'WooCommerce muestra un solo precio por producto. El plugin de Mercado Pago resuelve el cobro, pero el valor de cada cuota y el recargo aparecen cuando el cliente ya está pagando. Para mostrarlos antes, en la ficha de producto, hay tres caminos:',
          },
          {
            ol: [
              '**Un plugin de terceros** que agrega un simulador de cuotas. Es lo más rápido, pero dependés de cómo calcula y de que se mantenga actualizado.',
              '**Un fragmento de código** con tu tabla de coeficientes. Gratis y liviano, pero las tasas las actualizás a mano y solo informa: no cambia el cobro.',
              '**Un plugin a medida** que trae las tasas de la API de Mercado Pago y muestra las cuotas en la ficha, el carrito y el checkout. Es lo más completo y lo que conviene si vendés mucho en cuotas.',
            ],
          },
        ],
      },
      {
        id: 'por-que',
        titulo: 'Por qué mostrar las cuotas antes del checkout',
        bloques: [
          {
            p: 'En rubros como tecnología, electrodomésticos o muebles, muchos clientes deciden la compra por el valor de la cuota, no por el precio total. Si la ficha solo muestra el precio de contado, pasan tres cosas:',
          },
          {
            ul: [
              'El cliente no sabe si le entra en el presupuesto mensual y se va a buscar a otra tienda que sí lo muestre.',
              'Descubre el recargo recién en la pantalla de pago y abandona la compra con el carrito lleno.',
              'Te escribe por WhatsApp para preguntar “¿en cuántas cuotas sale?”, una consulta que la ficha podría haber respondido sola.',
            ],
          },
          {
            p: 'Es exactamente lo que le pasaba a Maxtecno, una tienda de tecnología: [en el caso completo](/trabajos/calculadora-cuotas-mercado-pago/) cuento cómo lo resolvimos.',
          },
        ],
      },
      {
        id: 'normativa',
        titulo: 'Qué tenés que informar en Argentina',
        bloques: [
          {
            p: 'Mostrar cuotas no es solo una decisión de diseño. La Resolución 51-E/2017 de la Secretaría de Comercio, modificada por la Resolución 240-E/2017, ordena cómo se informan los precios financiados. En la venta online tenés que mostrar:',
          },
          {
            ul: [
              'El **precio de contado**.',
              'La **cantidad de cuotas** y el **monto de cada una**.',
              'El **anticipo**, si lo pedís.',
              'El **costo financiero total (CFT)** y la tasa efectiva anual (TEA) cuando la financiación tiene interés.',
            ],
          },
          {
            p: 'Lo podés leer explicado en [Precios transparentes](https://www.argentina.gob.ar/justicia/derechofacil/leysimple/precios-transparentes), en el sitio del Gobierno.',
          },
          {
            nota: {
              titulo: 'Ojo con “sin interés”',
              texto:
                'Solo podés decir “sin interés” si el total en cuotas es igual al precio de contado. Si absorbés el costo de financiación, el cliente paga lo mismo en 1 o en 3 cuotas; si no, es una cuota con interés y corresponde mostrar el CFT. Ante la duda, consultalo con tu contador o abogado.',
            },
          },
        ],
      },
      {
        id: 'datos',
        titulo: 'Antes de empezar: de dónde salen los números',
        bloques: [
          {
            p: 'Cualquiera de las tres opciones necesita lo mismo: saber cuánto paga el cliente en cada plan. Para cada cantidad de cuotas importa el **coeficiente**, es decir, cuántas veces el precio de contado termina pagando:',
          },
          {
            ul: [
              'Coeficiente 1: cuotas sin interés. El total es igual al precio de contado.',
              'Coeficiente 1,25: el cliente paga un 25 % más que de contado. En un producto de $100.000, son $125.000 en total.',
            ],
          },
          {
            p: 'Las tasas de Mercado Pago cambian seguido y dependen de cómo tengas configuradas las cuotas en tu cuenta: si absorbés el costo de algún plan, ese plan sale sin interés para el cliente. Para no cargar números viejos, la fuente más confiable es la propia API de Mercado Pago, que devuelve los planes disponibles para un monto con su total y sus tasas (el endpoint `/v1/payment_methods/installments`).',
          },
        ],
      },
      {
        id: 'opcion-plugin',
        titulo: 'Opción 1: un plugin de terceros',
        bloques: [
          {
            p: 'En el repositorio de WordPress hay plugins que agregan un simulador de cuotas a la ficha de producto. Es la opción más rápida: lo instalás, cargás las tasas y en una tarde está funcionando. Antes de elegir uno, revisá:',
          },
          {
            ul: [
              '**Cuándo se actualizó por última vez** y si es compatible con tu versión de WooCommerce y con el checkout por bloques.',
              '**De dónde saca las tasas:** si las cargás a mano o las trae de la API de Mercado Pago.',
              '**Si muestra el CFT y la TEA**, o al menos te deja agregarlos.',
              '**Si es gratis o pago por suscripción**, y qué pasa con la tienda si dejás de pagar.',
              '**Cuánto pesa:** algunos cargan scripts en todas las páginas, no solo en la ficha.',
            ],
          },
          {
            p: 'Sirve si tenés un catálogo chico, pocas promociones y querés algo funcionando ya.',
          },
        ],
      },
      {
        id: 'opcion-codigo',
        titulo: 'Opción 2: un fragmento de código',
        bloques: [
          {
            p: 'Si te animás a tocar código, unas líneas en el `functions.php` de un tema hijo (o en un plugin de fragmentos como Code Snippets) alcanzan para mostrar los planes debajo del precio. Este ejemplo usa una tabla de coeficientes fija:',
          },
          {
            lenguaje: 'php',
            codigo: `// Muestra los planes de cuotas debajo del precio, en la ficha de producto.
add_action( 'woocommerce_single_product_summary', 'mostrar_cuotas_mercado_pago', 11 );

function mostrar_cuotas_mercado_pago() {
	global $product;
	if ( ! $product || ! $product->is_purchasable() ) {
		return;
	}

	// Cuotas => coeficiente (total a pagar / precio de contado).
	// Valores de ejemplo: reemplazalos por los de tu cuenta de Mercado Pago.
	$planes = array(
		3  => 1.00, // 3 cuotas sin interés.
		6  => 1.20,
		12 => 1.45,
	);

	$precio = (float) wc_get_price_to_display( $product );
	if ( $precio <= 0 ) {
		return;
	}

	echo '<ul class="cuotas-mercado-pago">';
	foreach ( $planes as $cuotas => $coeficiente ) {
		$total = $precio * $coeficiente;
		printf(
			'<li>%1$d cuotas de %2$s%3$s <small>(total: %4$s)</small></li>',
			$cuotas,
			wc_price( $total / $cuotas ),
			$coeficiente <= 1 ? ' <strong>sin interés</strong>' : '',
			wc_price( $total )
		);
	}
	echo '</ul>';
}`,
          },
          {
            p: 'La prioridad 11 lo ubica justo después del precio, que WooCommerce imprime con prioridad 10. En los productos variables, `wc_get_price_to_display` usa el precio más bajo, así que conviene acompañarlo con un “desde”.',
          },
          {
            p: 'Las limitaciones:',
          },
          {
            ul: [
              '**Las tasas son fijas:** cuando Mercado Pago las cambia, tenés que editar el código. Si te olvidás, la ficha muestra números que no coinciden con lo que se cobra.',
              '**No muestra el CFT ni la TEA:** para los planes con interés tenés que sumarlos al texto.',
              '**Solo informa:** el cliente sigue eligiendo las cuotas en la pantalla de Mercado Pago, y el pedido de WooCommerce no registra qué plan eligió.',
              '**Ojo con la caché:** si usás caché de página completa, la ficha puede seguir mostrando los valores viejos hasta que se vacíe.',
            ],
          },
        ],
      },
      {
        id: 'opcion-a-medida',
        titulo: 'Opción 3: un plugin a medida',
        bloques: [
          {
            p: 'Cuando las cuotas son una parte importante de las ventas, conviene un plugin hecho para tu tienda. Es lo que desarrollé para Maxtecno:',
          },
          {
            ul: [
              '**Ficha de producto:** debajo del precio se destaca la mejor opción (por ejemplo, 3 cuotas sin interés) y un botón abre un panel con todos los planes, el valor de cada cuota y el precio en efectivo.',
              '**Shortcode:** el mismo panel se puede usar en cualquier página.',
              '**Checkout:** al elegir Mercado Pago aparece un selector con el valor de cada cuota y el total; el resumen del pedido se actualiza sin recargar.',
              '**Recargo correcto:** el recargo del plan elegido se suma al carrito y la preferencia que llega a Mercado Pago ya trae el total y la cantidad de cuotas.',
              '**Tasas al día:** un panel en WordPress trae las tasas vigentes desde la API de Mercado Pago con un clic.',
              '**Plan guardado:** cada pedido registra el plan de cuotas elegido.',
            ],
          },
          {
            p: 'Lleva más trabajo que las otras dos opciones (en el caso de Maxtecno fueron dos semanas), pero queda adaptado a tu tienda y no depende de una suscripción. Podés ver cómo quedó en [el caso de Maxtecno](/trabajos/calculadora-cuotas-mercado-pago/).',
          },
        ],
      },
      {
        id: 'comparacion',
        titulo: 'Cuál te conviene',
        bloques: [
          {
            tabla: {
              titulo: 'Comparación de las tres opciones',
              columnas: ['', 'Plugin de terceros', 'Fragmento de código', 'Plugin a medida'],
              filas: [
                ['Tiempo para tenerlo', 'Una tarde', 'Una o dos horas', 'Una a tres semanas'],
                ['Tasas', 'Según el plugin', 'A mano', 'Desde la API'],
                ['Cuotas en el checkout', 'Según el plugin', 'No', 'Sí'],
                ['Plan guardado en el pedido', 'Según el plugin', 'No', 'Sí'],
                ['Ideal para', 'Catálogos chicos', 'Pocas promociones fijas', 'Tiendas que venden mucho en cuotas'],
              ],
            },
          },
        ],
      },
      {
        id: 'errores',
        titulo: 'Errores comunes',
        bloques: [
          {
            ul: [
              'Decir “sin interés” en planes que tienen recargo.',
              'Mostrar las cuotas pero esconder el precio de contado.',
              'Dejar tasas viejas después de que Mercado Pago las actualiza.',
              'Mostrar valores distintos en la ficha, el carrito y la pantalla de pago.',
              'Olvidarse de los productos variables, donde el precio cambia según la variación elegida.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        pregunta: '¿El plugin oficial de Mercado Pago muestra las cuotas en la ficha de producto?',
        respuesta:
          'Con la configuración estándar, no: el plugin oficial resuelve el cobro y el cliente elige las cuotas y ve su valor en el checkout. Para mostrarlas antes, en la ficha, necesitás un plugin adicional, un fragmento de código o un desarrollo a medida.',
      },
      {
        pregunta: '¿Puedo ofrecer cuotas sin interés con Mercado Pago?',
        respuesta:
          'Sí. Si absorbés el costo de financiación de un plan, ese plan sale sin interés para el cliente. Se configura desde tu cuenta de Mercado Pago y conviene revisar el costo antes de ofrecerlo en todo el catálogo.',
      },
      {
        pregunta: '¿Cada cuánto tengo que actualizar las tasas?',
        respuesta:
          'Cada vez que Mercado Pago las cambia, que puede ser varias veces al año. Si las cargás a mano, revisalas por lo menos una vez por mes. Con una integración a la API de Mercado Pago se actualizan con un clic.',
      },
      {
        pregunta: '¿Qué tengo que mostrar por ley cuando ofrezco cuotas?',
        respuesta:
          'En Argentina, la venta online tiene que informar el precio de contado, la cantidad y el monto de cada cuota, el anticipo si lo hay y, cuando hay interés, el costo financiero total (CFT) y la TEA, según la Resolución 51-E/2017 y su modificación, la 240-E/2017.',
      },
    ],
  },
  {
    slug: 'seo-local-pymes',
    seoTitle: 'SEO local: cómo aparecer en Google Maps',
    seoDescription:
      'Guía de SEO local para pymes: cómo armar el Perfil de Empresa en Google, conseguir reseñas reales y preparar tu sitio para aparecer cuando te buscan cerca.',
    corto: 'SEO local para pymes',
    categoria: 'SEO · SEO local',
    h1: ['SEO local: cómo aparecer en Google Maps ', 'cuando te buscan cerca'],
    bajada:
      'Cuando alguien busca “contador en Palermo” o “plomero cerca”, Google muestra primero un mapa con tres negocios. Te explico cómo decide cuáles, y los cinco pasos para que el tuyo tenga chances de estar ahí.',
    publicado: '2026-12-09',
    servicio: 'seo',
    cta: {
      titulo: '¿Vemos cómo te encuentra Google en tu zona?',
      bajada: 'Reviso tu Perfil de Empresa, tus reseñas y tu sitio, y te digo qué cambiar primero. El diagnóstico es gratis.',
      whatsapp: 'Hola Daniel, leí tu guía de SEO local y quería hacerte una consulta sobre mi negocio.',
    },
    secciones: [
      {
        id: 'respuesta-corta',
        titulo: 'La respuesta corta',
        bloques: [
          {
            p: 'Para las búsquedas con intención local, Google ordena los negocios según tres criterios: **relevancia** (qué tan bien coincide tu negocio con lo que se busca), **distancia** (qué tan cerca estás) y **prominencia** (qué tan conocido y bien valorado sos). La distancia no la podés cambiar; las otras dos, sí. Los cinco pasos:',
          },
          {
            ol: [
              '**Crear y verificar tu Perfil de Empresa en Google**, con el nombre real de tu negocio.',
              '**Completarlo a fondo:** la categoría correcta, horarios, servicios, fotos y el link a tu sitio.',
              '**Conseguir reseñas reales** de forma constante y responderlas todas.',
              '**Usar los mismos datos en todos lados:** nombre, dirección y teléfono idénticos en el sitio, las redes y los directorios.',
              '**Preparar tu sitio:** una página por servicio, tu zona bien clara y datos estructurados.',
            ],
          },
        ],
      },
      {
        id: 'como-decide',
        titulo: 'Cómo decide Google qué negocios mostrar',
        bloques: [
          {
            p: 'Google lo explica en [su página de ayuda sobre el ranking local](https://support.google.com/business/answer/7091):',
          },
          {
            ul: [
              '**Relevancia:** si tu perfil describe bien lo que hacés. Acá pesan la categoría, los servicios y la descripción.',
              '**Distancia:** qué tan lejos estás de quien busca, o de la zona que nombra en la búsqueda.',
              '**Prominencia:** qué tan conocido es tu negocio, dentro y fuera de Google. Cuentan la cantidad y la calidad de las reseñas, los links a tu sitio y que tu negocio aparezca mencionado en otros lugares.',
            ],
          },
          {
            p: 'La misma página aclara que no se puede pagar para mejorar el ranking local. Los anuncios de Google Ads pueden aparecer arriba del mapa, pero marcados como patrocinados: no cambian tu posición en los resultados normales.',
          },
          {
            nota: {
              titulo: 'Por qué también importa para la IA',
              texto:
                'Cuando alguien le pregunta a un asistente de IA por “un buen contador en Córdoba”, la respuesta suele salir de los mismos datos: perfiles de negocio, reseñas y sitios. Un perfil completo y con reseñas te sirve en Google y en esas respuestas.',
            },
          },
        ],
      },
      {
        id: 'perfil',
        titulo: 'Paso 1: el Perfil de Empresa en Google',
        bloques: [
          {
            p: 'El Perfil de Empresa (antes Google My Business) es la ficha de tu negocio en Google Maps y en el buscador. Se crea gratis desde [business.google.com](https://business.google.com/). Si tu negocio ya aparece en Maps porque lo cargó otra persona, podés reclamarlo en lugar de crear uno nuevo.',
          },
          {
            ul: [
              '**El nombre tiene que ser el real**, el que usás en tu cartel, tus facturas y tus redes. Agregarle palabras clave (“Estudio Pérez Contadores Palermo Monotributo”) va contra [las reglas de Google](https://support.google.com/business/answer/3038177) y puede terminar en la suspensión del perfil.',
              '**Si atendés en tu local**, cargá la dirección exacta. **Si vas a domicilio o trabajás de forma remota**, podés ocultarla y definir las zonas donde das servicio.',
              '**La verificación** confirma que el negocio es tuyo. Google elige el método según el caso; hoy suele pedir un video corto que muestre el lugar o las herramientas de trabajo. Hasta que no está verificado, el perfil no aparece completo.',
            ],
          },
        ],
      },
      {
        id: 'completar',
        titulo: 'Paso 2: completarlo a fondo',
        bloques: [
          {
            p: 'Un perfil a medio hacer compite en desventaja. Revisá cada sección:',
          },
          {
            ul: [
              '**Categoría principal:** es el dato que más pesa en la relevancia. Elegí la que describe lo que sos (“Contador”, “Peluquería”, “Diseñador de sitios web”), no lo que te gustaría vender. Las secundarias suman servicios complementarios.',
              '**Servicios o productos:** cargalos con el nombre con que los busca la gente, con una descripción corta y, si podés, el precio.',
              '**Horarios:** incluí los feriados. Que alguien llegue y encuentre cerrado termina en una mala reseña.',
              '**Descripción:** qué hacés, para quién y en qué zona, en lenguaje simple. Sin listas de palabras clave.',
              '**Fotos reales:** el frente, el interior, el equipo y los trabajos terminados. Las fotos de stock no generan confianza.',
              '**Link al sitio:** que apunte a la página más útil. Si querés medir las visitas que llegan desde el perfil, agregale parámetros UTM al link (por ejemplo, `utm_source=google` y `utm_campaign=perfil-empresa`) y las vas a ver separadas en Google Analytics.',
            ],
          },
        ],
      },
      {
        id: 'resenas',
        titulo: 'Paso 3: reseñas reales y respondidas',
        bloques: [
          {
            p: 'Las reseñas son la parte más visible de la prominencia: la cantidad, qué tan recientes son y qué dicen. Lo que mejor funciona es pedirlas siempre, como parte del trabajo:',
          },
          {
            ul: [
              '**Pedila en el momento justo:** cuando entregás el trabajo o el cliente te agradece. Más tarde, la mayoría se olvida.',
              '**Mandá el link directo:** en el Perfil de Empresa hay una opción para compartir un link que abre el formulario de reseña. Ahorrale al cliente tener que buscarte.',
              '**Pedíselas a todos tus clientes**, no solo a los que sabés que quedaron contentos.',
              '**Respondé todas**, también las negativas: agradecé, explicá sin pelear y ofrecé resolverlo por privado. Quien lee tu perfil mira más cómo respondés que la crítica en sí.',
            ],
          },
          {
            nota: {
              titulo: 'Lo que no se puede hacer',
              texto:
                'Google prohíbe ofrecer descuentos, regalos o cualquier beneficio a cambio de una reseña, y también comprarlas o escribirlas vos. Está en su [política de interacción falsa](https://support.google.com/contributionpolicy/answer/7400114): las reseñas se pueden borrar y el perfil puede quedar restringido, con un aviso visible para tus clientes.',
            },
          },
        ],
      },
      {
        id: 'datos',
        titulo: 'Paso 4: los mismos datos en todos lados',
        bloques: [
          {
            p: 'Google cruza la información de tu negocio con lo que encuentra en otros sitios. Si en tu web figura un teléfono, en Instagram otro y en un directorio una dirección vieja, le cuesta confirmar cuál es el correcto. Escribí el **nombre, la dirección y el teléfono** exactamente igual en:',
          },
          {
            ul: [
              'Tu sitio web (en el pie de página y en la página de contacto).',
              'Instagram, Facebook, LinkedIn y WhatsApp Business.',
              'Los directorios y cámaras de tu rubro, y las plataformas donde vendés o te contratan.',
              '**Bing Places**, que puede importar tu perfil de Google en pocos minutos. Bing alimenta a Copilot y a otros buscadores, así que es un paso corto que vale la pena.',
              '**Apple Business Connect**, para aparecer bien en Apple Maps, que usan muchos clientes con iPhone.',
            ],
          },
        ],
      },
      {
        id: 'sitio',
        titulo: 'Paso 5: un sitio preparado para tu zona',
        bloques: [
          {
            p: 'El perfil y el sitio se potencian entre sí: Google usa tu sitio para entender qué hacés y dónde. Lo básico:',
          },
          {
            ul: [
              '**Una página por servicio**, con el nombre del servicio en el título y una explicación real, no un párrafo genérico.',
              '**Tu zona clara:** en qué barrio o ciudad estás y qué zonas cubrís, dicho de forma natural en el texto.',
              '**Nombre, dirección y teléfono visibles** en el pie de todas las páginas, iguales a los del perfil.',
              '**Datos estructurados** de tipo `LocalBusiness` (o uno más específico, como `ProfessionalService` o `Dentist`), que le confirman a Google tu dirección, tus horarios y tu rubro.',
              '**Rápido y cómodo en el celular**, que es desde donde se hace la mayoría de las búsquedas locales.',
            ],
          },
          {
            nota: {
              titulo: 'Cuidado con las páginas por barrio',
              texto:
                'Crear decenas de páginas casi iguales cambiando solo el nombre del barrio (“Plomero en Belgrano”, “Plomero en Núñez”…) es lo que Google llama páginas puerta, y figura en sus [políticas contra el spam](https://developers.google.com/search/docs/essentials/spam-policies). Hacé páginas por zona solo si tenés algo propio que decir de cada una: trabajos hechos ahí, una sucursal o condiciones distintas.',
            },
          },
        ],
      },
      {
        id: 'medir',
        titulo: 'Cómo medir si funciona',
        bloques: [
          {
            ul: [
              '**Rendimiento del Perfil de Empresa:** cuántas veces apareciste, con qué búsquedas, y cuántas llamadas, pedidos de cómo llegar y clics al sitio generaste.',
              '**Google Analytics:** las visitas que llegan desde el perfil, gracias a los parámetros UTM del link.',
              '**Search Console:** las búsquedas que incluyen tu barrio o tu ciudad, y en qué posición aparece tu sitio.',
            ],
          },
          {
            p: 'Los cambios en el perfil se notan en semanas; las reseñas y la prominencia se construyen en meses. Compará siempre contra el mismo período anterior, porque muchos rubros tienen temporada.',
          },
        ],
      },
      {
        id: 'rutina',
        titulo: 'Qué hacer una vez y qué hacer siempre',
        bloques: [
          {
            tabla: {
              titulo: 'Tareas de SEO local según su frecuencia',
              columnas: ['', 'Tarea', 'Tiempo aproximado'],
              filas: [
                ['Una vez', 'Crear, verificar y completar el Perfil de Empresa', 'Una tarde, más la verificación'],
                ['Una vez', 'Unificar los datos en el sitio, las redes y los directorios', 'Una o dos tardes'],
                ['Cada semana', 'Pedir reseñas y responder las nuevas', '15 minutos'],
                ['Cada mes', 'Subir fotos nuevas y revisar horarios y servicios', '30 minutos'],
                ['Cada mes', 'Mirar el rendimiento del perfil y de Search Console', '30 minutos'],
              ],
            },
          },
        ],
      },
      {
        id: 'errores',
        titulo: 'Errores comunes',
        bloques: [
          {
            ul: [
              'Agregarle palabras clave al nombre del negocio.',
              'Tener dos perfiles para el mismo negocio, por ejemplo uno viejo que nunca se cerró.',
              'Elegir una categoría principal demasiado general.',
              'Dejar reseñas sin responder, sobre todo las negativas.',
              'Cambiar de teléfono o de dirección y no actualizarlo en todos lados.',
              'Ofrecer un descuento a cambio de reseñas.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        pregunta: '¿Cuánto tarda en verse el resultado del SEO local?',
        respuesta:
          'Los cambios en el Perfil de Empresa suelen notarse en algunas semanas. Ganar posiciones frente a competidores con más reseñas y más antigüedad lleva meses, y depende de cuántos negocios de tu rubro hay en tu zona.',
      },
      {
        pregunta: '¿Puedo aparecer en Google Maps si no tengo local a la calle?',
        respuesta:
          'Sí. Si atendés a domicilio o de forma remota, podés ocultar tu dirección en el Perfil de Empresa y definir las zonas donde das servicio.',
      },
      {
        pregunta: '¿Puedo borrar una reseña negativa?',
        respuesta:
          'Solo podés reportarla si incumple las políticas de Google, por ejemplo si es falsa, ofensiva o no corresponde a tu negocio. Si es la opinión real de un cliente, lo mejor es responderla con calma y ofrecer una solución.',
      },
      {
        pregunta: '¿Pagar Google Ads mejora mi posición en el mapa?',
        respuesta:
          'No. Los anuncios aparecen marcados como patrocinados, pero no cambian tu posición en los resultados normales. Google aclara que no se puede pagar para mejorar el ranking local.',
      },
    ],
  },
]

export const getGuia = (slug) => guias.find((g) => g.slug === slug)

// Guías de un servicio (por id), para enlazarlas desde su landing.
export const guiasDeServicio = (idServicio) => guias.filter((g) => g.servicio === idServicio)

// Guía relacionada con un caso de trabajo, si la hay.
export const guiaDeTrabajo = (slugTrabajo) => guias.find((g) => g.trabajo === slugTrabajo)
