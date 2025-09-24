import React from "react";
import "./Inicio.css"; // Importamos el archivo CSS para el estilo

const Inicio = () => {
  // Rutas de las imágenes de fondo
  const imagen1 = "/img/Inicio1.jpg";  // Fondo 1
  const imagen2 = "/img/Inicio2.jpg";  // Fondo 2
  const imagen3 = "/img/Inicio3.jpg";  // Fondo 3

  return (
    <div className="inicio-container">
      {/* Sección de Bienvenida */}
      <header className="inicio-header" 
        style={{
          backgroundImage: `url(${imagen1})`, // Fondo dinámico para la bienvenida
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '100vh',
          color: 'white',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        <div className="inicio-overlay" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',  // Overlay oscuro para el texto
        }}></div>
        
        <div className="inicio-header-content" style={{
          zIndex: 1,
          textAlign: 'center',
        }}>
          <h1 className="inicio-title" style={{
            fontSize: '3.5em',
            margin: 0,
            fontWeight: 'bold',
            color: '#f1c40f',
            textShadow: '2px 2px 5px rgba(0, 0, 0, 0.5)',
          }}>Bienvenido a Nuestra Tienda de Smartphones</h1>
          <p className="inicio-tagline" style={{
            fontSize: '1.5em',
            marginTop: '15px',
            textShadow: '2px 2px 5px rgba(0, 0, 0, 0.5)',
          }}>
            Este es una tienda donde encontraras muchos smartphones a buen precio
          </p>
        </div>
      </header>

      {/* Sección Acerca de Nosotros */}
      <section className="inicio-about">
        <h2>¿Quienes Somos?</h2>
        <p>
        En nuestra empresa, entendemos que un teléfono inteligente no es solo un dispositivo; es tu compañero en cada paso de tu vida: el que captura tus recuerdos más preciados, conecta tus ideas con el mundo y te ayuda a alcanzar tus metas. Por eso, trabajamos cada día para ofrecerte las mejores opciones, adaptadas a tus necesidades, con precios justos y calidad garantizada.
        </p>
        <p>
        Imagina todas las cosas que puedes lograr con el teléfono adecuado en tus manos: captura momentos inolvidables, mantén tu productividad al máximo o disfrutar de tus juegos favoritos como nunca antes. El futuro está en la palma de tu mano, y empieza con la decisión de confiar en nosotros. 
        </p>
        <div
          className="inicio-about-image"
          style={{
            backgroundImage: `url(${imagen2})`, // Imagen de fondo para esta sección
          }}
        ></div>
      </section>

      {/* Sección de Valores */}
      <section className="inicio-values">
        <h2>Nuestro Objetivo</h2>
        <p>
        En nuestra tienda, nuestro objetivo es ser el destino número uno para quienes no buscan solo teléfonos inteligentes, sino una experiencia tecnológica completa. Queremos que encuentres el dispositivo perfecto que se adapta a tu estilo de vida y te ayude a lograr más, ya sea en el trabajo, en casa o mientras viajas.
        </p>
        <p>
          La honestidad es clave en todas nuestras interacciones, y nos aseguramos de que cada producto y servicio que ofrecemos esté a la altura de nuestras promesas. Creemos en el trabajo en equipo y en la constante mejora continua para brindar soluciones eficaces y de calidad.
        </p>
        <div
          className="inicio-values-image"
          style={{
            backgroundImage: `url(${imagen3})`, // Imagen de fondo para esta sección
          }}
        ></div>
      </section>

      {/* Sección Visión */}
      <section className="inicio-vision">
        <h2>Nuestra Visión</h2>
        <p>
          Nos esforzamos por ser una empresa globalmente reconocida por nuestra capacidad de innovar y de ofrecer soluciones que realmente marquen la diferencia. Queremos seguir creciendo, expandiendo nuestras operaciones y manteniendo un compromiso firme con la sostenibilidad, la responsabilidad social y el respeto al medio ambiente.
        </p>
        <p>
          Con la ayuda de tecnologías avanzadas y un equipo comprometido, seguimos trabajando para brindar soluciones cada vez más sofisticadas y accesibles. Nuestra visión está enfocada en ser la opción número uno para nuestros clientes, creando valor de manera constante y sostenible.
        </p>
      </section>
    </div>
  );
};

export default Inicio;
