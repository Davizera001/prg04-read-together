import ProfileView from '../components/ProfileView';

// /perfil — atalho para o perfil do usuário autenticado (rota privada).
export default function MyProfile() {
  return <ProfileView key="me" isOwnPage />;
}
