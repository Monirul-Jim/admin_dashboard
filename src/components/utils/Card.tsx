export const Icon = ({ name, className }: { name: string, className?: string }) => (
  <div className={`p-1 rounded-full ${className}`}>
    <span className="text-xs font-mono">{name[0]}</span>
  </div>
);

const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white rounded-xl shadow-sm p-4 ${className}`}>
    {children}
  </div>
);
export default Card;