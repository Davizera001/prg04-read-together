import { useParams } from 'react-router-dom';
import ProfileView from '../components/ProfileView';

// /usuarios/:username — perfil público. O `key` recria o componente ao trocar de usuário.
export default function UserProfile() {
  const { username } = useParams();
  return <ProfileView key={username} username={username} />;
}
