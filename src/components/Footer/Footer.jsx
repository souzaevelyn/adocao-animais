import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">🐾 Adote um Amigo</p>
        <nav className="footer__links" aria-label="Links do rodapé">
          <Link to="/animais">Ver animais</Link>
          <Link to="/cadastro">Cadastrar animal</Link>
          <Link to="/adocao">Quero adotar</Link>
        </nav>
        <p className="footer__copy">
          Este projeto foi desenvolvido para fins acadêmicos por Evelyn Oliveira de Souza, estudante de
          pós graduação em Desenvolvimento Full Stack pela Puc Rio.
        </p>
      </div>
    </footer>
  );
}
