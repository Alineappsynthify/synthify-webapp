interface CreditBadgeProps {
  credits: number;
}

export function CreditBadge({ credits }: CreditBadgeProps) {
  return (
    <div className="mr-2">
      <span className="text-[18px] font-bold text-[var(--synthify-text-primary)]">
        {credits.toLocaleString('pt-BR')} créditos
      </span>
    </div>
  );
}
