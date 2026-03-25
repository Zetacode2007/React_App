export const Saludo = (props) => {
  return (
    <div>
      <h1>Hola, soy {props.nombre} {props.apellido}</h1>
      <p>tengo {props.edad} años</p>
    </div>
  );
};
`` 