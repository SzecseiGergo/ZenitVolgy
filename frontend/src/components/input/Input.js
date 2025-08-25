const Input = (props) => {
  const handleOnChange = (event) => props.setter(event.target.value);

  return (
    <div className="d-flex flex-row align-items-center mb-4">
      {props.icon}
      <div className="form-outline flex-fill mb-0">
        <input
          type={props.type}
          id={props.id}
          className="form-control"
          onChange={props.onChange || handleOnChange}
          placeholder={props.placeholder}
          onFocus={(e) => { e.target.value = ''; }}
          onBlur={(e) => { e.target.placeholder = `Saját ${props.placeholder} megadása.`; }}
          name={props.name}
          data-testid={props['data-testid']}
          value={props.value}
        />
      </div>
    </div>
  );
};

export default Input;
