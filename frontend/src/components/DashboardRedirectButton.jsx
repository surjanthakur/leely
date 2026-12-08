import './DashboardRedirectButton.css';
import { useNavigate } from 'react-router-dom';
import { FlameSticker } from 'stick-it-up';

export default function DashboardRedirectButton() {
  const navigate = useNavigate();

  const handleClick = async (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <>
      <button type="button" onClick={handleClick} className="button">
        open Dashboard
        <FlameSticker size={25} peel />
      </button>
    </>
  );
}
