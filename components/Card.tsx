interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-6 ${className}`}>
      {children}
    </div>
  );
}
