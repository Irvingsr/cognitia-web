import { Link } from 'react-router-dom'

/** Lo que se dice de WhatsApp viene de las páginas oficiales de Meta, consultadas el 24-dic-2026. */
const Fuente = ({ a, children }) => (
  <a href={a} target="_blank" rel="noreferrer">{children}</a>
)
const LISTAS = 'https://faq.whatsapp.com/2861038884085362/?cms_platform=android&locale=es_LA'
const DISPOSITIVOS = 'https://faq.whatsapp.com/647349420360876/?locale=es_LA'
const AGENTES = 'https://faq.whatsapp.com/395911122612120/?cms_platform=android&locale=es_LA'
const CONEXION = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users/'
const PRECIOS = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/?locale=es_LA'

export default function PostCrmParaWhatsapp() {
  return (
    <article>
      <p>
        El lunes un cliente pide precio por WhatsApp y le contesta una persona. El miércoles llama y le
        contesta otra. El viernes pregunta de nuevo y nadie sabe qué se le prometió. Cuando eso se
        repite, alguien propone comprar un CRM.
      </p>
      <p>
        A veces sí hace falta. Muchas veces todavía no. Esta es la forma de saberlo sin escuchar a un
        vendedor.
      </p>

      <h2>Qué es un CRM, sin vueltas</h2>
      <p>
        Es un programa que guarda la respuesta a cuatro preguntas sobre cada cliente: quién lo atiende, qué
        pidió, qué se le prometió y qué sigue. Lo mismo se puede apuntar en una hoja de cálculo, y para
        empezar muchas veces basta. Un <strong>CRM para WhatsApp</strong> pone esas respuestas junto a la
        conversación, para no andar buscando en el teléfono de otra persona.
      </p>

      <h2>Haz esta prueba antes de pagar</h2>
      <p>
        Escoge diez conversaciones de la semana pasada. En cada una contesta:
      </p>
      <ol>
        <li>¿Quién la atiende?</li>
        <li>¿Qué pidió el cliente?</li>
        <li>¿Qué le prometimos?</li>
        <li>¿Qué sigue y qué día?</li>
      </ol>
      <p>
        Fíjate en cuántas tuviste que preguntarle a alguien o leer todo desde el principio. Eso te dice
        más que cualquier demostración:
      </p>
      <ul>
        <li><strong>Contestaste casi todo sin ayuda.</strong> No necesitas un programa.</li>
        <li><strong>Sabes las respuestas, pero no están escritas.</strong> Empieza con una hoja compartida.</li>
        <li><strong>Cada quien te dijo algo distinto.</strong> Ahí un CRM empieza a tener sentido.</li>
      </ul>

      <h2>Cuándo basta con WhatsApp Business</h2>
      <p>
        La app gratuita hace más de lo que parece. Para un negocio donde contestan una o dos personas,
        esto suele alcanzar:
      </p>
      <ul>
        <li>
          <strong>Listas.</strong> <Fuente a={LISTAS}>Puedes crear hasta 20</Fuente> y separar a los
          clientes: nuevos, cotizados, por entregar, por cobrar. Si no te aparecen, busca «Etiquetas»:
          sirven para lo mismo.
        </li>
        <li>
          <strong>Varios dispositivos.</strong> La misma cuenta se usa en tu teléfono y en{' '}
          <Fuente a={DISPOSITIVOS}>hasta cuatro dispositivos vinculados</Fuente>. Si el teléfono principal
          pasa más de 14 días sin usarse, se desconectan.
        </li>
        <li>
          <strong>Respuestas rápidas</strong> para lo que te preguntan todos los días: precios, horario,
          ubicación.
        </li>
      </ul>
      <p>
        Meta, la dueña de WhatsApp, también tiene{' '}
        <Fuente a={AGENTES}>funciones para repartir los chats entre varias personas</Fuente>. Dependen de
        una suscripción de pago y no aparecen en todas las cuentas. Revisa si la tuya las tiene antes de
        buscar otro programa.
      </p>

      <h2>Cuándo basta con una hoja compartida</h2>
      <p>
        Si contestan pocas personas y lo que falla es que nadie apunta, una hoja de cálculo aguanta
        bastante. Seis columnas: cliente, qué pidió, quién lo atiende, qué se le prometió, qué sigue y
        qué día.
      </p>
      <p>
        Un renglón inventado, para que se vea: <em>Ferretería de Paraíso · 40 metros de cable · Rosa ·
        precio enviado · confirmar el pedido · jueves</em>.
      </p>
      <p>
        La hoja funciona con una condición: alguien la abre cada mañana y les escribe a los que tocan ese
        día. Si nadie va a hacer eso, un programa tampoco lo va a hacer.
      </p>

      <h2>Señales de que ya te hace falta</h2>
      <ul>
        <li>El mismo cliente habla con dos o tres personas y nadie ve lo que dijo la otra.</li>
        <li>Cuando alguien falta o renuncia, sus clientes se quedan sin quien los atienda.</li>
        <li>La hoja va atrasada porque llegan más mensajes de los que alcanzan a apuntar.</li>
        <li>Para saber cuántas cotizaciones siguen abiertas tienes que preguntarle a cada quien.</li>
        <li>
          Vendes a varios municipios y hay clientes que nunca han pisado tu local: todo lo que saben de
          ti pasa por el teléfono.
        </li>
      </ul>
      <p>
        Si te reconoces en una, espera. Si te reconoces en varias, vale la pena ver opciones.
      </p>

      <h2>Qué cambia en tu WhatsApp cuando lo conectas</h2>
      <p>
        Para que un programa lea y conteste tus mensajes, tu número se conecta a la plataforma de WhatsApp
        para empresas. <Fuente a={CONEXION}>Meta permite hacerlo</Fuente> con el número que ya usas en
        WhatsApp Business y sin dejar la app, pero algunas cosas cambian:
      </p>
      <ul>
        <li>
          Se pueden pasar los mensajes de los últimos seis meses, pero las fotos, los audios y los
          documentos solo de las últimas dos semanas. Los chats de grupo no pasan.
        </li>
        <li>Las listas de difusión que ya tienes quedan solo para consulta y no puedes crear nuevas.</li>
        <li>
          Los mensajes temporales, los de una sola vista y la ubicación en tiempo real se desactivan en
          los chats individuales.
        </li>
        <li>
          Se cierra la sesión en las computadoras y los otros teléfonos vinculados. Los vuelves a vincular,
          menos la aplicación de WhatsApp para Windows, que no es compatible: en esa computadora se usa
          WhatsApp Web.
        </li>
        <li>
          El teléfono principal se sigue usando. Si pasa unos 14 días sin actividad, la conexión se corta.
        </li>
        <li>
          Desde el programa contestas libremente durante las 24 horas que siguen al último mensaje del
          cliente. Después solo puedes mandarle una plantilla, que es un mensaje que Meta aprueba antes.
          Desde la app le escribes cuando quieras.
        </li>
        <li>
          Lo que escribes desde la app sigue siendo gratis. Lo que manda el programa lo{' '}
          <Fuente a={PRECIOS}>cobra Meta por mensaje</Fuente>. Las primeras 1,000 respuestas de cada mes
          no las cobra.
        </li>
      </ul>
      <p>
        No todos los proveedores ofrecen esta conexión y algunos te piden un número nuevo. Es lo primero
        que hay que preguntar.
      </p>

      <h2>Siete preguntas antes de contratar</h2>
      <ol>
        <li>¿Conservo mi número y puedo seguir usando la app?</li>
        <li>¿Qué se paga una sola vez, qué cada mes y qué por mensaje?</li>
        <li>¿Cuántas personas lo pueden usar con ese precio?</li>
        <li>¿Quién lo configura y quién le enseña a mi equipo?</li>
        <li>¿Qué tiene que llenar cada persona y cuánto tiempo le quita al día?</li>
        <li>¿Quién me contesta cuando algo falle?</li>
        <li>Si un día lo dejo, ¿cómo me llevo mi lista de clientes?</li>
      </ol>
      <p>
        La quinta es la que decide si se va a usar. Un programa que nadie llena es una lista vieja que se
        paga cada mes.
      </p>

      <h2>Lo que un CRM no arregla</h2>
      <p>
        No contesta por ti si nadie está a cargo. No unifica los precios que cada quien da distinto. No
        convence a tu equipo de apuntar. Eso se acuerda entre personas y conviene hacerlo antes, porque el
        programa va a copiar el orden, o el desorden, que ya tienes.
      </p>

      <h2>Esta semana haz solo esto</h2>
      <p>
        Repite la prueba de las diez conversaciones con dos personas de tu equipo, cada una por su lado, y
        compara lo que contestan. Si coinciden, ahórrate el programa. Si no, ya sabes qué arreglar primero.
      </p>
      <p>
        En la visita hacemos una versión corta, con un solo cliente. Son 30 minutos y no tiene costo. Si tu
        negocio está en la capital, mira{' '}
        <Link to="/villahermosa">la visita en Villahermosa</Link>; en los municipios,{' '}
        <Link to="/comalcalco">la visita en Comalcalco y la Chontalpa</Link>. Si quieres empezar por lo que
        se repite, lee las{' '}
        <Link to="/blog/automatizar-whatsapp-negocio">cinco conversaciones de WhatsApp que se pueden automatizar</Link>.
      </p>
    </article>
  )
}
