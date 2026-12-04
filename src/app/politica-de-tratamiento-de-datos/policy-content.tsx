import type { ReactNode } from "react";

type PolicySection = {
  id: string;
  title: string;
  content: ReactNode;
};

export const policyIntroduction = "En cumplimiento de la Ley Estatutaria 1581 de 2012, el Decreto 1377 de 2013 y demás normas concordantes, IMPORTADORA Y COMERCIALIZADORA DE BELLEZA S&M S.A.S., C´DIVA NAILS SAS y JAIRO ACUÑA BELTRAN, adoptan la presente Política para el tratamiento y protección de datos personales. Quienes en adelante llamaremos como LAS EMPRESAS.";

export const policySections: PolicySection[] = [
  {
    id: "responsables",
    title: "I. Identificación de los Responsables",
    content: (
      <>
        <p>Somos un grupo empresarial con el mismo objeto y administrado por los mismos.</p>
        <dl className="space-y-3 rounded-xl bg-slate-50 p-4 sm:p-5">
          <div>
            <dt className="font-semibold text-slate-950">IMPORTADORA Y COMERCIALIZADORA DE BELLEZA S&amp;M SAS</dt>
            <dd>NIT: 900525261-4</dd>
            <dd>Domicilio principal: Cra 20 #13-39 Piso 2 – of 206</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-950">C’DIVA NAILS SAS</dt>
            <dd>NIT: 901277322-4</dd>
            <dd>Domicilio principal: Diag 47ª Sur #52c-91 Piso 2</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-950">JAIRO ACUÑA BELTRAN</dt>
            <dd>NIT: 19.387.273-4</dd>
            <dd>Domicilio principal: Cra 20 #13-39 Piso 2 – of 206</dd>
          </div>
        </dl>
        <p>Correo para Habeas Data: <a href="mailto:onailsbta@gmail.com">onailsbta@gmail.com</a></p>
        <p>Área responsable de cumplimiento: Gerencia operaciones logísticas y educativas</p>
      </>
    ),
  },
  {
    id: "marco-legal",
    title: "II. Marco legal",
    content: (
      <p>Constitución Política art. 15; Ley 1266 de 2008; Ley 1581 de 2012; Decretos 1727 de 2009 y 2952 de 2010; Decreto 1377 de 2013; normas de la Superintendencia de Industria y Comercio – SIC incluida la Resolución 0238 del 24 de junio de 2024, sobre lineamientos de cumplimiento y gestión del RNBD.</p>
    ),
  },
  {
    id: "ambito",
    title: "III. Ámbito de Aplicación de la Política",
    content: (
      <>
        <p>La presente Política de Tratamiento y Protección de Datos Personales es aplicable a toda la información clasificada como dato personal que se encuentre bajo la responsabilidad de la Empresa, en su calidad de Responsable del Tratamiento.</p>
        <p>Todos los trabajadores, contratistas, proveedores, aliados estratégicos y cualquier tercero que, en el desarrollo de sus funciones o actividades, recolecten, almacenen, usen, transmitan, transfieran, circulen o supriman datos personales en nombre de la Empresa, deberán conocer, cumplir y respetar las disposiciones contenidas en esta Política.</p>
      </>
    ),
  },
  {
    id: "definiciones",
    title: "IV. Definiciones",
    content: (
      <>
        <p><strong>Autorización:</strong> Consentimiento previo, expreso e informado del titular para tratar sus datos. Puede darse por escrito, de forma electrónica o por otro medio que permita su consulta posterior. No puede interpretarse por silencio.</p>
        <p><strong>Aviso de privacidad:</strong> Comunicación dirigida al titular en la que el responsable informa la existencia de la política de tratamiento, las finalidades del tratamiento y cómo ejercer los derechos de habeas data.</p>
        <p><strong>Base de datos:</strong> Conjunto organizado de datos personales, físicos o digitales, sometido a tratamiento, cualquiera sea su modalidad de formación, almacenamiento u organización.</p>
        <p><strong>Dato personal:</strong> Cualquier información vinculada o que pueda asociarse a una persona natural identificada o identificable.</p>
        <p><strong>Dato público:</strong> Información que no es privada, semiprivada ni sensible. Ejemplos: estado civil, profesión u oficio, calidad de comerciante o servidor público; datos contenidos en registros y documentos públicos.</p>
        <p><strong>Dato semiprivado:</strong> Información que no es íntima ni pública y cuyo conocimiento interesa a un sector o grupo. Ejemplos típicos: comportamiento financiero y crediticio, relaciones con la seguridad social.</p>
        <p><strong>Dato privado:</strong> Información de naturaleza reservada, propia del ámbito íntimo del titular. Ejemplos: historia clínica, hábitos personales, información patrimonial no pública.</p>
        <p><strong>Dato sensible:</strong> Datos que afectan la intimidad o cuyo uso indebido puede generar discriminación, como origen racial o étnico, orientación política, convicciones religiosas o filosóficas, pertenencia a sindicatos u organizaciones, datos de salud y vida sexual, y datos biométricos. Para esta política se incluye de forma expresa la captura y tratamiento de biométricos: imágenes, video, huellas, rasgos faciales y de voz. Su tratamiento exige autorización explícita y se limita a finalidades estrictamente necesarias.</p>
        <p><strong>Tratamiento:</strong> Cualquier operación sobre datos personales: recolección, almacenamiento, uso, circulación, transmisión, transferencia, actualización o supresión.</p>
        <p><strong>Transferencia:</strong> Envío de datos personales por un responsable ubicado en Colombia a otro responsable (receptor) dentro o fuera del país.</p>
        <p><strong>Transmisión:</strong> Comunicación de datos personales por el responsable a un encargado para que realice tratamiento por cuenta de aquel, dentro o fuera del país, mediante contrato de transmisión.</p>
        <p><strong>Responsable del tratamiento:</strong> Persona natural o jurídica, pública o privada, que decide sobre la base de datos y/o el tratamiento de los datos personales.</p>
        <p><strong>Encargado del tratamiento:</strong> Persona natural o jurídica, pública o privada, que realiza el tratamiento de datos personales por cuenta del responsable.</p>
        <p><strong>Titular:</strong> Persona natural cuyos datos personales son objeto de tratamiento.</p>
        <p><strong>Habeas data:</strong> Derecho del titular a conocer, acceder, actualizar, rectificar y suprimir sus datos personales, y a revocar la autorización cuando proceda, en los términos de la ley.</p>
      </>
    ),
  },
  {
    id: "principios",
    title: "V. Principios",
    content: (
      <>
        <p><strong>Legalidad:</strong> El tratamiento de datos es una actividad reglada: solo puede hacerse conforme a la Constitución, la Ley 1581 de 2012, sus decretos y las instrucciones de la SIC. Ningún tratamiento sin base legal o autorización válida.</p>
        <p><strong>Finalidad:</strong> Los datos se recogen para propósitos específicos, explícitos y legítimos, informados al titular. No se usan para fines diferentes o incompatibles. Si la finalidad cambia de forma sustancial, se requiere nueva autorización.</p>
        <p><strong>Libertad:</strong> El tratamiento exige consentimiento previo, expreso e informado del titular. No vale el silencio. Solo se prescinde de autorización en las excepciones legales (p. ej., orden judicial, datos públicos, urgencia médica).</p>
        <p><strong>Veracidad o calidad:</strong> La información debe ser veraz, completa, exacta, actualizada, comprobable y comprensible. Está prohibido tratar datos parciales, incompletos, fraccionados o que induzcan a error.</p>
        <p><strong>Transparencia:</strong> El titular puede obtener, en cualquier momento y sin restricciones indebidas, información sobre la existencia y uso de sus datos, a través de canales claros y oportunamente atendidos.</p>
        <p><strong>Acceso y circulación restringida:</strong> Los datos solo pueden ser tratados por personas autorizadas o previstas en la ley. No deben quedar disponibles en medios abiertos (como internet) sin controles de acceso. Conservación solo por el tiempo necesario.</p>
        <p><strong>Seguridad:</strong> La empresa adopta medidas técnicas, humanas y administrativas para evitar adulteración, pérdida, uso, acceso o consulta no autorizados. Incluye controles de acceso, contratos de confidencialidad, copias de seguridad, gestión de incidentes y registros de auditoría.</p>
        <p><strong>Confidencialidad:</strong> Quien intervenga en el tratamiento debe guardar reserva incluso después de terminada la relación. Solo se comunica información cuando hay autorización del titular o mandato legal.</p>
        <p><strong>Parágrafo:</strong> La empresa solo recolectará datos pertinentes, adecuados y estrictamente necesarios para las finalidades informadas (criterio de minimización y proporcionalidad).</p>
      </>
    ),
  },
  {
    id: "derechos",
    title: "VI. Derechos del titular",
    content: (
      <>
        <p>En cumplimiento de lo dispuesto en el artículo 8 de la Ley 1581 de 2012, el Decreto 1377 de 2013 y demás normas concordantes, los titulares de los datos personales tienen los siguientes derechos:</p>
        <ol type="a">
          <li>Conocer, actualizar y rectificar sus datos personales frente a la empresa, en su calidad de responsable o encargado del tratamiento. Este derecho se podrá ejercer, entre otros, respecto de datos parciales, inexactos, incompletos, fraccionados, que induzcan a error, o aquellos cuyo tratamiento esté prohibido o no haya sido autorizado.</li>
          <li>Solicitar prueba de la autorización otorgada para el tratamiento de sus datos personales, salvo cuando expresamente no se requiera de conformidad con lo previsto en el artículo 10 de la Ley 1581 de 2012.</li>
          <li>Ser informado por la empresa, previa solicitud, respecto del uso que le ha dado a sus datos personales.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio por infracciones a lo dispuesto en la Ley 1581 de 2012 y demás normas aplicables.</li>
          <li>Revocar la autorización y/o solicitar la supresión de sus datos personales cuando en el tratamiento no se respeten los principios, derechos y garantías constitucionales y legales. La revocatoria y/o supresión procederá siempre que la Superintendencia de Industria y Comercio haya determinado que en el tratamiento la empresa ha incurrido en conductas contrarias a la ley y la Constitución.</li>
          <li>Acceder de manera gratuita a sus datos personales que hayan sido objeto de tratamiento.</li>
        </ol>
      </>
    ),
  },
  {
    id: "datos-de-menores",
    title: "VII. Datos de niños, niñas y adolescentes",
    content: (
      <>
        <p>El tratamiento de datos personales de niños, niñas y adolescentes es facultativo y debe realizarse siempre en atención al interés superior de ellos, respetando sus derechos fundamentales.</p>
        <p>La empresa se compromete a dar un tratamiento adecuado a dicha información, garantizando su seguridad, confidencialidad y, en lo posible, teniendo en cuenta la opinión de los menores en calidad de titulares de sus datos personales.</p>
      </>
    ),
  },
  {
    id: "deberes",
    title: "VIII. Deberes de LAS EMPRESAS",
    content: (
      <>
        <p>En virtud de lo dispuesto en el artículo 17 de la Ley 1581 de 2012, la Empresa, en calidad de Responsable del Tratamiento de Datos Personales, asume los siguientes deberes frente a los titulares y las autoridades de protección de datos:</p>
        <ol type="a">
          <li>Garantizar al titular, en todo momento, el pleno y efectivo ejercicio del derecho de hábeas data.</li>
          <li>Solicitar y conservar, en las condiciones previstas por la ley, copia de la respectiva autorización otorgada por el titular cuando sea necesaria.</li>
          <li>Informar debidamente al titular sobre la finalidad de la recolección de sus datos y los derechos que le asisten en virtud de la autorización otorgada.</li>
          <li>Conservar la información bajo condiciones de seguridad, con el fin de impedir su adulteración, pérdida, consulta, uso o acceso no autorizado o fraudulento.</li>
          <li>Garantizar que la información suministrada sea veraz, completa, exacta, actualizada, comprobable y comprensible.</li>
          <li>Actualizar la información de forma oportuna, comunicando al encargado del tratamiento todas las novedades respecto de los datos que previamente se hayan suministrado, y adoptar las medidas necesarias para que la información se mantenga actualizada.</li>
          <li>Rectificar la información cuando sea incorrecta y comunicar lo pertinente al encargado del tratamiento.</li>
          <li>Suministrar al encargado del tratamiento, según corresponda, únicamente datos cuyo tratamiento esté autorizado de conformidad con la Ley 1581 de 2012.</li>
          <li>Exigir al encargado del tratamiento el respeto a las condiciones de seguridad y privacidad de la información de los titulares.</li>
          <li>Tramitar oportunamente las consultas y reclamos formulados por los titulares en los términos establecidos en la Ley 1581 de 2012.</li>
          <li>Adoptar procedimientos internos para garantizar el cumplimiento de la Ley de Protección de Datos y, en especial, para la atención oportuna de consultas y reclamos.</li>
          <li>Informar al encargado del tratamiento cuando determinada información se encuentre en discusión por parte del titular, una vez se haya presentado una reclamación y mientras no haya finalizado el trámite respectivo.</li>
          <li>Informar al titular, previa solicitud, sobre el uso dado a sus datos personales.</li>
          <li>Notificar a la Superintendencia de Industria y Comercio sobre violaciones a los códigos de seguridad y la existencia de riesgos en la administración de la información de los titulares.</li>
          <li>Cumplir las instrucciones y requerimientos que imparta la Superintendencia de Industria y Comercio en relación con el cumplimiento de la Ley 1581 de 2012.</li>
        </ol>
      </>
    ),
  },
  {
    id: "tratamiento-y-finalidades",
    title: "IX. Tratamiento y finalidades",
    content: (
      <>
        <p>LAS EMPRESAS. en calidad de responsable del tratamiento de datos personales, recolecta, almacena, procesa, usa, circula, transmite o transfiere los datos personales, atendiendo de manera estricta los deberes de seguridad y confidencialidad previstos en la Ley 1581 de 2012, el Decreto 1377 de 2013 y demás normas concordantes, con las siguientes finalidades:</p>
        <ol>
          <li>
            <strong>Gestión contractual y laboral:</strong>
            <ul>
              <li>Realizar procesos de selección, contratación, administración de personal, pago de nómina, seguridad social, prestaciones sociales, programas de bienestar y salud ocupacional, así como mantener actualizada la historia laboral de los trabajadores.</li>
              <li>Controlar el acceso e ingreso a las instalaciones de la empresa, clientes y/o aliados estratégicos.</li>
              <li>Implementar sistemas de control biométrico y videovigilancia, con fines de seguridad, control disciplinario interno y para atención de requerimientos judiciales o administrativos.</li>
            </ul>
          </li>
          <li>
            <strong>Gestión comercial y de clientes:</strong>
            <ul>
              <li>Registrar clientes, proveedores y aliados estratégicos para el desarrollo de la actividad comercial y contractual de la empresa.</li>
              <li>Gestionar trámites, peticiones, quejas, reclamos, sugerencias o felicitaciones.</li>
              <li>Enviar información sobre productos, servicios, promociones, eventos, capacitaciones o actividades organizadas por la empresa.</li>
              <li>Medir la calidad del servicio y niveles de satisfacción de los clientes mediante encuestas o formularios.</li>
            </ul>
          </li>
          <li>
            <strong>Gestión administrativa y de cumplimiento legal:</strong>
            <ul>
              <li>Elaborar estudios, análisis, estadísticas y reportes internos relacionados con la operación de la empresa.</li>
              <li>Atender requerimientos de autoridades judiciales, administrativas, de control y vigilancia.</li>
              <li>Conservar evidencia de actividades internas, reuniones, capacitaciones o auditorías.</li>
              <li>Cumplir con obligaciones legales, contractuales, tributarias y de seguridad social aplicables a la empresa.</li>
            </ul>
          </li>
          <li>
            <strong>Gestión de seguridad y protección de bienes e instalaciones:</strong>
            <ul>
              <li>Monitorear y registrar mediante sistemas de video vigilancia las actividades que se desarrollen en las instalaciones de la empresa, con el fin de proteger a las personas, activos e información corporativa.</li>
              <li>Realizar análisis de seguridad para mitigar riesgos físicos, tecnológicos y de entorno.</li>
            </ul>
          </li>
          <li>
            <strong>Comunicación y relacionamiento:</strong>
            <ul>
              <li>Contactar al titular a través de correo electrónico, llamadas telefónicas, mensajes de texto (SMS), WhatsApp, aplicaciones de mensajería instantánea o correspondencia física para enviar información relacionada con servicios, novedades, eventos o actividades propias de la empresa.</li>
            </ul>
          </li>
        </ol>
        <h3>Categorías de datos tratados</h3>
        <ul>
          <li><strong>Identificación y contacto:</strong> nombres, documento, dirección, correos, teléfonos.</li>
          <li><strong>Laborales/contractuales:</strong> historia laboral, evaluaciones, formación, nómina, seguridad social.</li>
          <li><strong>Proveedores/contratistas/clientes:</strong> datos de contacto, bancarios y contractuales necesarios.</li>
          <li><strong>Datos sensibles:</strong> biométricos (foto, video y/o rasgos para control de acceso); salud ocupacional (SG-SST) en la medida necesaria.</li>
          <li><strong>Soportes tecnológicos:</strong> registros de acceso a sistemas, direcciones IP, logs.</li>
        </ul>
        <h3>Finalidades específicas – Videovigilancia y biometría</h3>
        <ul>
          <li><strong>Videovigilancia (CCTV):</strong> prevención de incidentes, control de accesos, soporte probatorio de hechos, seguimiento de incidentes de seguridad. Las imágenes podrán usarse como evidencia en investigaciones internas y eventuales procedimientos disciplinarios laborales, y ponerse a disposición de autoridades competentes.</li>
          <li><strong>Biometría:</strong> autenticación y control de acceso a instalaciones o activos críticos. No se usarán datos biométricos con fines diferentes a los informados ni se realizarán perfiles automatizados.</li>
          <li>Uso comercial en redes de difusión o redes sociales, netamente con fines publicitarios y de mercadeo la persona autoriza la captación, fijación, reproducción, comunicación pública y difusión de mi imagen, fotografía, video y/o voz adquiridas en eventos, capacitaciones y demás actividades propias del objeto social de la compañía, pueden ser utilizadas para alimentar el contenido de las redes sociales (tales como Instagram, Facebook, TikTok, LinkedIn, YouTube, entre otras) y sitios web oficiales de la marca, sin que se vulnere el tratamiento de datos y el derecho de habeas data.</li>
        </ul>
        <h3>Conservación</h3>
        <ul>
          <li><strong>Videos CCTV:</strong> 90 días calendario; si hay incidente o requerimiento, por el tiempo necesario.</li>
          <li><strong>Registros biométricos:</strong> por el tiempo de la relación y las obligaciones legales asociadas a seguridad/auditoría; luego, supresión o amonificación.</li>
        </ul>
      </>
    ),
  },
  {
    id: "biometria-y-video",
    title: "X. Tratamiento de datos biométricos y video (desarrollo)",
    content: (
      <ol>
        <li><strong>Captura:</strong> cámaras en ingresos, pasillos y áreas comunes; dispositivos biométricos en puntos autorizados.</li>
        <li><strong>Señalización:</strong> avisos visibles “Zona videovigilada” y aviso de privacidad.</li>
        <li><strong>Acceso restringido:</strong> solo personal autorizado, el líder de protección de datos y proveedores encargados por la empresa, para dicha gestión.</li>
        <li><strong>Encargados:</strong> empresas de seguridad y operadores/proveedores de redes y servicios de telecomunicaciones que soportan la infraestructura como el acceso mínimo necesario, confidencialidad, medidas de seguridad.</li>
        <li><strong>Evaluación de impacto (recomendada):</strong> análisis de riesgos para biometría/CCTV y registro de controles.</li>
      </ol>
    ),
  },
  {
    id: "autorizacion",
    title: "XI. Autorización del titular",
    content: (
      <ul>
        <li>Será previa, expresa e informada por medios escritos, electrónicos o registrada por medios que permitan consulta posterior.</li>
        <li>No se requiere autorización en los casos indicados por la ley (información pública, orden judicial, urgencia médica, fines históricos/estadísticos/científicos con amonificación, Registro Civil).</li>
        <li>Para datos sensibles (biometría, salud ocupacional) se solicitará autorización explícita.</li>
      </ul>
    ),
  },
  {
    id: "legitimacion",
    title: "XII. Legitimación para ejercer derechos",
    content: (
      <p>Puede ejercerlos: el titular; causahabientes; representante/apoderado; por estipulación a favor de otro; en menores, su representante legal (escuchando al menor según su madurez).</p>
    ),
  },
  {
    id: "canales-de-contacto",
    title: "XIII. Canales para solicitudes (consultas, reclamos, peticiones)",
    content: (
      <>
        <ul>
          <li>Correo electrónico: <a href="mailto:onailsbta@gmail.com">onailsbta@gmail.com</a></li>
          <li>Teléfono: <a href="tel:+573503355100">3503355100</a></li>
          <li>Dirección física para radicación: Diag. 47A Sur #52c-91 Piso 2</li>
          <li>
            Responsables internos:
            <ul>
              <li>Líder de Protección de Datos (LPD): Stefhanya Rivera Prieto – Gerente de operaciones logísticas y educativa</li>
            </ul>
          </li>
        </ul>
        <h3>Términos legales</h3>
        <h4>1. Consultas</h4>
        <p>El titular, sus causahabientes o representantes podrán consultar la información personal del titular contenida en las bases de datos de la Empresa.</p>
        <ul>
          <li>La consulta será atendida en un término máximo de diez (10) días hábiles contados a partir de la fecha de recibo de la misma.</li>
          <li>En caso de que no sea posible atender la consulta dentro de dicho término, se informará al interesado, expresando los motivos de la demora y señalando la fecha en que se atenderá, la cual en ningún caso podrá superar treinta (30) días hábiles siguientes al vencimiento del primer término.</li>
        </ul>
        <h4>2. Reclamos</h4>
        <p>Cuando el titular considere que la información contenida en las bases de datos debe ser objeto de corrección, actualización, supresión, revocatoria de autorización, o cuando advierta un presunto incumplimiento de los deberes establecidos en la Ley de Protección de Datos, podrá presentar un reclamo a través de los canales dispuestos por la Empresa.</p>
        <ul>
          <li>
            El reclamo deberá presentarse con la siguiente información mínima:
            <ul>
              <li>Nombre e identificación del titular.</li>
              <li>Datos de contacto (dirección física, electrónica y teléfono).</li>
              <li>Descripción clara de los hechos que originan el reclamo.</li>
              <li>Documentos que se quieran hacer valer.</li>
              <li>Firma del titular o representante (si aplica).</li>
            </ul>
          </li>
          <li>Si el reclamo resulta incompleto, la Empresa requerirá al interesado dentro de los cinco (5) días hábiles siguientes para que subsane las fallas. Transcurridos dos (2) meses desde la fecha del requerimiento sin respuesta, se entenderá que el titular desistió del reclamo.</li>
          <li>El reclamo será atendido en un término máximo de quince (15) días hábiles contados a partir del día siguiente a su recepción. Cuando no fuere posible atenderlo en ese término, se informará al interesado los motivos de la demora y la nueva fecha de respuesta, la cual en ningún caso podrá superar ocho (8) días hábiles siguientes al vencimiento del primer término.</li>
          <li>En caso de que quien reciba el reclamo no sea competente para resolverlo, dará traslado a quien corresponda en un término máximo de dos (2) días hábiles e informará al titular de la situación.</li>
        </ul>
      </>
    ),
  },
  {
    id: "procedimiento",
    title: "XV. Procedimiento de Acceso, Rectificación, revocatoria y Cancelación (supresión) de datos personales",
    content: (
      <>
        <h3>Requisitos de la Solicitud</h3>
        <p>La consulta o reclamación deberá contener como mínimo:</p>
        <ol>
          <li>Nombre completo y apellidos del Titular, causahabiente o representante/apoderado.</li>
          <li>Documento de identidad del solicitante y, de ser el caso, acreditación de la calidad en la que actúa.</li>
          <li>Dirección física y/o electrónica para recibir la respuesta y teléfonos de contacto.</li>
          <li>Objeto de la consulta o reclamación.</li>
          <li>Fundamentos o hechos que motivan la solicitud, con una breve descripción del derecho que se desea ejercer (acceso, rectificación, supresión, revocatoria, actualización, etc.).</li>
          <li>Relación de los documentos anexos que soportan la petición.</li>
          <li>Firma del solicitante, cuando aplique.</li>
        </ol>
        <p><strong>Nota:</strong> Si la solicitud resulta incompleta, se requerirá al interesado dentro de los cinco (5) días hábiles siguientes a la recepción para subsanar la información. Si no se corrige dentro de los dos (2) meses siguientes, se entenderá que ha desistido.</p>
        <h3>Procedimiento para Consultas</h3>
        <ul>
          <li>Las consultas se atenderán en un término máximo de diez (10) días hábiles contados a partir de la fecha de recibo.</li>
          <li>Si no fuere posible atender dentro de dicho plazo, se informará al interesado antes del vencimiento del término inicial, indicando las razones de la demora y la fecha en la que se resolverá.</li>
          <li>En ningún caso el plazo adicional podrá superar los treinta (30) días hábiles siguientes al vencimiento del primer término.</li>
        </ul>
        <h3>Procedimiento para Reclamaciones</h3>
        <ol>
          <li><strong>Radicación:</strong> El titular, sus causahabientes o representantes podrán presentar reclamación en los casos de corrección, actualización, supresión o presunto incumplimiento.</li>
          <li><strong>Traslado de competencia:</strong> Si quien recibe la reclamación no es competente, dará traslado a quien corresponda en un término máximo de dos (2) días hábiles, informando de la situación al interesado.</li>
          <li><strong>Plazo de respuesta:</strong> La reclamación será atendida en un término máximo de quince (15) días hábiles contados desde el día siguiente a su recepción.</li>
          <li><strong>Prórroga:</strong> Si no fuere posible atenderla en dicho término, se comunicará al interesado los motivos de la demora y la nueva fecha de respuesta, la cual no podrá superar los ocho (8) días hábiles siguientes al vencimiento del primer término.</li>
          <li><strong>Registro en la base de datos:</strong> Una vez recibida la reclamación, se deberá incluir en la base de datos una leyenda que indique “reclamo en trámite” y el motivo del mismo, en un término no mayor a dos (2) días hábiles. Esta leyenda deberá mantenerse hasta que la reclamación sea resuelta.</li>
        </ol>
        <h3>Supresión y Revocatoria</h3>
        <ul>
          <li>El titular podrá en todo momento solicitar la supresión de sus datos y/o revocar la autorización otorgada.</li>
          <li>Esta solicitud no procederá cuando el Titular tenga un deber legal o contractual de permanecer en la base de datos.</li>
          <li>La revocatoria o supresión se tramitará siguiendo el procedimiento de reclamación.</li>
        </ul>
        <h3>Escalamiento y Supervisión</h3>
        <ul>
          <li>En caso de persistir la inconformidad, el Titular podrá acudir ante la Delegatura de Protección de Datos Personales de la Superintendencia de Industria y Comercio, autoridad competente en Colombia.</li>
          <li>El Ministerio garantizará mecanismos de trazabilidad y seguimiento a cada caso.</li>
        </ul>
      </>
    ),
  },
  {
    id: "transferencias-y-transmisiones",
    title: "XVI. Transferencias y transmisiones (nacionales e internacionales)",
    content: (
      <p>LAS EMPRESAS podrán transferir y/o transmitir datos a encargados y terceros, en Colombia o en el exterior, para finalidades aquí descritas, garantizando niveles adecuados de protección. Si el país de destino no ofrece nivel adecuado, se obtendrá consentimiento expreso del titular o se acudirá a excepciones legales.</p>
    ),
  },
  {
    id: "registro-nacional",
    title: "XVII. Registro Nacional de Bases de Datos – RNBD (SIC)",
    content: (
      <p>IMPORTADORA Y COMERCIALIZADORA DE BELLEZA S&amp;M S.A.S. registrará y mantendrá actualizadas sus bases de datos en el RNBD de la SIC (altas, cambios, incidentes de seguridad, supresiones), conforme a la regulación vigente (incluida la Resolución 0238 de 2024).</p>
    ),
  },
  {
    id: "seguridad",
    title: "XVIII. Seguridad de la información",
    content: (
      <p>La empresa aplicará controles técnicos, organizacionales y físicos acordes al riesgo: control de accesos, cifrado donde aplique, gestión de contraseñas, registros de eventos, respaldos, acuerdos de confidencialidad, capacitación periódica y evaluaciones de riesgo para biometría/CCTV.</p>
    ),
  },
  {
    id: "vigencia",
    title: "XIX. Vigencia y cambios de la Política",
    content: (
      <p>La misma entra en vigencia desde el <time dateTime="2026-12-03">3 de diciembre de 2026</time>. Cualquier cambio sustancial será comunicado a los titulares por nuestra página web o a través de correo electrónico e incorporado al RNBD cuando corresponda.</p>
    ),
  },
];
