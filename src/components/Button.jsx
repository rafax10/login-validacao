function Button({ text, onClick }) {
  return (
    <button className='login-button' type="submit" onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;

