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
]

export const getGuia = (slug) => guias.find((g) => g.slug === slug)

// Guías de un servicio (por id), para enlazarlas desde su landing.
export const guiasDeServicio = (idServicio) => guias.filter((g) => g.servicio === idServicio)

// Guía relacionada con un caso de trabajo, si la hay.
export const guiaDeTrabajo = (slugTrabajo) => guias.find((g) => g.trabajo === slugTrabajo)
