import { ReactNode } from "react";

interface CardProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

const Card = ({ title, description, children, className = "" }: CardProps) => {
  return (
    <div className={`rounded-lg border bg-card p-6 shadow-sm transition-shadow hover:shadow-md ${className}`}>
      {title && <h3 className="text-lg font-semibold text-card-foreground mb-2">{title}</h3>}
      {description && <p className="text-muted-foreground mb-4">{description}</p>}
      {children}
    </div>
  );
};

export default Card;
