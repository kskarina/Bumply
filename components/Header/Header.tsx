import Logo from '@/components/Logo/Logo';
import Icon from '@/components/Icon/Icon';
import css from './Header.module.css';

interface HeaderProps {
  onOpenMenu: () => void;
}

// Показується тільки на мобілці та планшеті, на десктопі хедера немає
export default function Header({ onOpenMenu }: HeaderProps) {
  return (
    <header className={css.header}>
      <Logo />
      <button
        type="button"
        className={css.burger}
        onClick={onOpenMenu}
        aria-label="Відкрити меню"
      >
        <Icon name="menu" size={32} />
      </button>
    </header>
  );
}
