import { Link } from 'react-router-dom'

/** Pasos y reglas tomados de la ayuda oficial de Google, consultada el 24-dic-2026. */
const Ayuda = ({ n, children }) => (
  <a href={`https://support.google.com/business/answer/${n}?hl=es-419`} target="_blank" rel="noreferrer">{children}</a>
)

export default function PostPonerNegocioEnGoogleMaps() {
  return (
    <article>
      <p>
        Son las siete de la noche. Alguien en Cárdenas trae una llanta baja y busca en su celular
        una vulcanizadora abierta. Google le enseña unas cuantas en el mapa. Si la tuya no está
        ahí, no se entera de que existes, aunque trabajes a dos calles.
      </p>
      <p>
        Salir en ese mapa no cuesta. Se hace con una ficha que Google llama Perfil de Negocio, y la
        puedes crear desde tu celular. Aquí va el paso a paso, con los errores que más retrasan.
      </p>

      <h2>Qué tener a la mano</h2>
      <ul>
        <li>
          <strong>Una cuenta de Google tuya.</strong> No la de un sobrino, un empleado o una agencia:
          quien tiene la cuenta controla la ficha. A los demás les das acceso después.
        </li>
        <li><strong>El nombre del negocio</strong>, tal como está en tu letrero o como lo conocen tus clientes.</li>
        <li><strong>La dirección</strong>, o los municipios a los que vas si trabajas a domicilio.</li>
        <li><strong>Un teléfono que sí contesten</strong> y tu horario real.</li>
        <li><strong>Fotos</strong> de la entrada, del interior y de lo que vendes.</li>
      </ul>

      <h2>Paso 1. Revisa si ya existe</h2>
      <p>
        A veces un cliente ya agregó tu negocio al mapa sin avisarte. Abre Google Maps y búscalo por
        nombre y por dirección. Si aparece, no hagas otra ficha: reclama esa.
      </p>
      <ul>
        <li>
          Toca tu negocio, entra a «Acerca de» y elige «Reclamar esta empresa» y luego «Administrar
          ahora». <Ayuda n="2911778">Así lo indica Google</Ayuda>.
        </li>
        <li>
          Si no aparece ese botón, puede que la ficha ya tenga dueño, o que el dueño ya seas tú.
          Entra a{' '}
          <a href="https://business.google.com/add" target="_blank" rel="noreferrer">business.google.com/add</a>,
          escribe el nombre y la dirección y elige tu negocio de la lista. Si te avisa que otra
          persona la administra, toca «Solicitar acceso»: esa persona tiene tres días para
          responder. <Ayuda n="4566671">Aquí está qué sigue</Ayuda> si no contesta.
        </li>
      </ul>

      <h2>Paso 2. Crea la ficha</h2>
      <p>
        Si no existe, entra a{' '}
        <a href="https://business.google.com/add" target="_blank" rel="noreferrer">business.google.com/add</a>{' '}
        con tu cuenta y contesta lo que te pide. Tres respuestas pesan más que las otras.
      </p>
      <h3>El nombre</h3>
      <p>
        Escribe el de tu letrero y nada más. «Taller Tu Nombre frenos clutch baratos Cárdenas» parece
        buena idea, pero <Ayuda n="3038177">Google no permite palabras de más en el nombre</Ayuda> y
        puede suspender la ficha.
      </p>
      <h3>La categoría</h3>
      <p>
        Google te da una lista. Elige la que diga con más precisión qué eres y agrega solo las que de
        verdad correspondan. Lo demás va en servicios.
      </p>
      <h3>La ubicación</h3>
      <p>
        Te va a preguntar si tienes un lugar que los clientes puedan visitar.
      </p>
      <ul>
        <li>
          <strong>Si recibes gente en tu local,</strong> contesta que sí, pon la dirección y mueve
          el punto del mapa hasta tu entrada: si tu calle no tiene número, el punto guía más que la
          dirección. Necesitas un letrero fijo con el nombre:{' '}
          <Ayuda n="3038177">Google lo pide</Ayuda> a todo el que muestra su dirección. Si no lo
          tienes, ponlo antes de crear la ficha; también sirve pintado en la pared.
        </li>
        <li>
          <strong>Si recibes gente y además vas con el cliente,</strong> contesta que sí, pon tu dirección y agrega también
          los municipios a los que vas. Si todavía no tienes letrero,{' '}
          <Ayuda n="9157481">Google te pide registrarte</Ayuda> como negocio que va con el cliente, sin
          mostrar tu dirección.
        </li>
        <li>
          <strong>Si solo vas con el cliente,</strong> contesta que no y agrega los municipios que
          atiendes. Tu casa no aparece. Puedes poner hasta 20 zonas; Google recomienda que no queden a
          más de dos horas de camino.
        </li>
        <li>
          <strong>Si solo vendes por internet,</strong> no te toca ficha. Google la reserva para
          negocios que <Ayuda n="13763036">atienden en persona</Ayuda>.
        </li>
      </ul>

      <h2>Paso 3. Demuestra que el negocio es tuyo</h2>
      <p>
        Google elige cómo comprobarlo: con un código por teléfono, mensaje o correo, con una
        videollamada o con un video que grabas tú. No siempre te deja escoger, y{' '}
        <Ayuda n="7107242">la revisión puede tardar hasta cinco días hábiles</Ayuda>. Ya verificada,
        una ficha nueva <Ayuda n="145585">puede tardar hasta un mes</Ayuda> en salir en las búsquedas.
      </p>
      <p>
        Si te toca video, planéalo antes de grabar. <Ayuda n="14271705">Esto es lo que revisan</Ayuda>:
      </p>
      <ul>
        <li>Una sola toma, sin cortes, de 30 segundos o más, grabada desde el celular en tu perfil.</li>
        <li>La calle y algún punto conocido, para que se vea dónde estás.</li>
        <li>
          <strong>Si tienes local:</strong> tu letrero, con el mismo nombre que pusiste en la ficha, el
          negocio por dentro y algo que solo hace quien trabaja ahí, como abrir la caja.
        </li>
        <li>
          <strong>Si vas con el cliente:</strong> tus herramientas, tu camioneta o tu uniforme con el
          nombre del negocio, y tú trabajando. También sirve un permiso, una factura o un recibo de luz
          donde se lea ese nombre.
        </li>
        <li>
          Nada de caras de otras personas, datos privados, números de cuenta, RFC ni identificaciones.
          Si enseñas un papel, tápalos.
        </li>
      </ul>
      <p>
        Si te llega un código, no se lo dictes a nadie, aunque diga que llama de Google.
      </p>

      <h2>Paso 4. Contesta lo que tu cliente quiere saber</h2>
      <p>
        Una ficha verificada pero vacía ayuda poco. Complétala en este orden:
      </p>
      <ol>
        <li>
          <strong>Horario.</strong> El real, también en días festivos. Quien llega el 24 de diciembre
          y encuentra cerrado se acuerda.
        </li>
        <li>
          <strong>WhatsApp.</strong> En «Editar perfil», busca «Contacto» y después «Chat». Tu enlace
          es https://wa.me/52 seguido de tus diez dígitos, sin espacios. Antes de guardarlo, ábrelo en
          otro celular: tiene que abrir tu chat. Si no, agrega un 1 después del 52.{' '}
          <Ayuda n="15013580">Google aclara</Ayuda> que esa opción no aparece en todos los perfiles; si
          no la ves, pon tu número como teléfono principal.
        </li>
        <li>
          <strong>Servicios o productos.</strong> Con las palabras que usa tu cliente. Si te piden
          «balatas», escribe balatas, no «sistemas de frenado». No a todos los giros les sale esa
          opción; si no la ves, escríbelo en la descripción.
        </li>
        <li>
          <strong>Fotos.</strong> La entrada como se ve desde la calle, el mostrador, tu gente
          trabajando. Tomadas por ti, no bajadas de internet.
        </li>
      </ol>

      <h2>Paso 5. Pide reseñas a todos</h2>
      <p>
        Tu ficha tiene <Ayuda n="16816815">un enlace para pedirlas</Ayuda>: está en «Leer opiniones» y
        luego «Obtener más opiniones». Mándalo por WhatsApp cuando termines un trabajo. Si quieres un
        código QR para el mostrador, sácalo desde una computadora: en el celular no se puede. Que cada
        cliente escriba la suya cuando quiera: Google no permite presionarlo para que lo haga ahí
        mismo. Este mensaje lo puedes copiar:
      </p>
      <p>
        <em>
          «Gracias por tu compra. ¿Nos dejas tu opinión en Google? Le sirve a quien todavía no nos
          conoce. Aquí está el enlace: …»
        </em>
      </p>
      <p>
        <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=es-419" target="_blank" rel="noreferrer">Google prohíbe</a>{' '}
        tres cosas que mucha gente hace sin saberlo: dar un descuento o un regalo a cambio, pedírselas
        solo a los clientes contentos y decirles qué escribir. Y contéstalas todas. Cuando una sea
        mala, responde con calma y ofrece resolverlo por teléfono; esa respuesta la lee el siguiente
        cliente.
      </p>

      <h2>Por qué a veces sales abajo</h2>
      <p>
        <Ayuda n="7091">Google ordena los negocios por tres cosas</Ayuda>: qué tanto coincide tu ficha
        con lo que buscan, qué tan cerca estás de quien busca y qué tan conocido es tu negocio. Por eso
        una refaccionaria de Cunduacán puede salir primero para alguien de Cunduacán y no aparecer para
        alguien de Paraíso.
      </p>
      <p>
        No se puede pagar por un mejor lugar en esa lista. Los anuncios son otra cosa y salen marcados.
        Si alguien te llama a nombre de Google para cobrarte por aparecer,{' '}
        <Ayuda n="6212928">cuelga</Ayuda>.
      </p>

      <h2>Cuatro errores que salen caros</h2>
      <ul>
        <li>Hacer una segunda ficha del mismo negocio porque la primera quedó mal.</li>
        <li>Poner la dirección de un lugar donde no atiendes a nadie.</li>
        <li>Crear todo con la cuenta de otra persona y perder el acceso cuando se va.</li>
        <li>Cambiar de horario o de teléfono y avisar solo en Facebook.</li>
      </ul>

      <h2>Esta semana haz solo esto</h2>
      <p>
        Pídele su celular a alguien que nunca haya buscado tu negocio y haz la prueba lejos de tu local:
        Google toma en cuenta desde dónde se busca y lo que esa persona ya buscó. Escribe lo que vendes
        y tu municipio, sin el nombre de tu negocio. Apunta tres cosas: si sales, qué dato está mal y
        qué negocio aparece antes. Con eso ya sabes por dónde empezar.
      </p>
      <p>
        Para revisar punto por punto, abre la{' '}
        <a href="/recursos/checklist-google-maps.pdf" target="_blank" rel="noreferrer">lista de 16 puntos para tu ficha</a>{' '}
        y márcala con tu negocio enfrente. Si prefieres que lo veamos juntos, así trabajo{' '}
        <Link to="/google-maps-y-pagina-web">Google Maps y página web para negocios en Tabasco</Link>. Y
        si ya te encuentran pero los mensajes se quedan sin contestar, empieza por{' '}
        <Link to="/blog/crm-para-whatsapp">ordenar tu WhatsApp</Link>.
      </p>
    </article>
  )
}
