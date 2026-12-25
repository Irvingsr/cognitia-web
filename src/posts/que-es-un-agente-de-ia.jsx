import { Link } from 'react-router-dom'

export default function PostQueEsUnAgenteDeIA() {
  return (
    <article>
      <p>
        Cuando escuchas "agente digital", probablemente imaginas algo complicado, costoso o
        reservado para empresas grandes. La realidad es otra: un agente digital es simplemente
        un programa que puede <strong>recibir una tarea, decidir cómo resolverla y ejecutarla</strong> —
        sin que nadie tenga que estar presente para supervisarlo.
      </p>
      <p>
        Piénsalo así: es como tener a alguien que contesta las 24 horas con la información que tú le
        diste y te pasa lo que no sabe resolver.
      </p>

      <h2>¿En qué se diferencia de un chatbot?</h2>
      <p>
        Un chatbot tradicional solo responde preguntas con respuestas predefinidas. Si alguien
        pregunta algo que no está en su guion, no sabe qué hacer.
      </p>
      <p>
        Un agente digital puede <strong>entender el contexto</strong>, tomar decisiones y
        conectarse con otras herramientas. Por ejemplo: recibe un mensaje de WhatsApp, contesta
        con tus precios y horarios, pregunta lo que falta para cotizar y te pasa la conversación
        con todo anotado.
      </p>

      <h2>Ejemplos en negocios como el tuyo</h2>
      <ul>
        <li><strong>Restaurante:</strong> contesta preguntas sobre el menú, los horarios y las zonas de entrega, y te pasa el pedido con los datos completos.</li>
        <li><strong>Clínica:</strong> contesta las preguntas de siempre, anota qué horario prefiere el paciente y le avisa a recepción. Los recordatorios de cita se instalan aparte.</li>
        <li><strong>Tienda:</strong> responde preguntas sobre productos, pide medidas y cantidades y te deja la solicitud lista para que mandes el precio.</li>
        <li><strong>Despacho legal:</strong> recibe la consulta, pregunta lo básico del caso y se la pasa a quien debe atenderla.</li>
      </ul>

      <h2>¿Cuánto tiempo puede ahorrarte?</h2>
      <p>
        Depende de cuántas tareas se repiten en tu negocio, así que conviene hacer la cuenta con tus
        números. Durante una semana anota cuántas horas se van en contestar lo mismo, copiar datos
        o armar reportes. Después pon esos datos en la{' '}
        <Link to="/calculadora">calculadora</Link> y mira cuánto vale ese tiempo en un año.
      </p>
      <p>
        No son horas para trabajar más. Son horas para trabajar en lo que realmente importa.
      </p>

      <h2>¿Necesitas saber de tecnología para usarlo?</h2>
      <p>
        No. Ese es exactamente el modelo de Cognitia: nosotros diseñamos, construimos e
        integramos el agente en tu operación. Le enseñamos a tu equipo a usarlo y no necesitas
        personal técnico.
      </p>
      <p>
        El agente se conecta a tu WhatsApp Business. Si quieres que trabaje con otra herramienta,
        como tu agenda o tu CRM, primero revisamos si se puede y te lo decimos por escrito.
        Algunas{' '}
        <Link to="/blog/crm-para-whatsapp">funciones de WhatsApp cambian al conectarlo</Link>; las
        revisamos contigo antes de mover nada.
      </p>

      <h2>¿Por dónde empezar?</h2>
      <p>
        El primer paso es entender qué procesos de tu negocio consumen más tiempo y se repiten
        más. Por ahí empezamos en la primera conversación, que dura 30 minutos y no tiene costo.
      </p>
      <p>
        Revisamos un caso reciente de tu negocio y te digo qué arreglaría primero, aunque la
        respuesta sea que todavía no necesitas un agente.
      </p>
    </article>
  )
}
