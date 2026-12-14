import { Link } from 'react-router-dom';
import LogoMark from './LogoMark';

export default function Logo({ to = '/' }) {
  return (
    <Link to={to} className="rt-brand">
      <LogoMark size={38} />
      <span>ReadTogether</span>
    </Link>
  );
}
