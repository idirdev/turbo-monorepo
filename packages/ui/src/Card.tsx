import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional title displayed in the card header */
  title?: string;
  /** Optional description below the title */
  description?: string;
  /** Footer content (buttons, links, etc.) */
  footer?: React.ReactNode;
  /** Visual padding size */
  padding?: "none" | "sm" | "md" | "lg";
  /** Add a subtle hover elevation effect */
  hoverable?: boolean;
}

const paddingStyles: Record<NonNullable<CardProps["padding"]>, string> = {
  none: "",
  sm: "p-3",
  md: "p-5",
  lg: "p-8",
};

/**
 * Versatile Card component with optional header, body, and footer sections.
 *
 * @example
 * <Card title="Project Stats" description="Overview of your activity" hoverable>
 *   <p>Content goes here</p>
 * </Card>
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      title,
      description,
      footer,
      padding = "md",
      hoverable = false,
      className = "",
      children,
      ...rest
    },
    ref
  ) => {
    const baseStyles =
      "rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden";
    const hoverStyles = hoverable
      ? "transition-shadow hover:shadow-md cursor-pointer"
      : "";

    const wrapperClasses = [baseStyles, hoverStyles, className]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={wrapperClasses} {...rest}>
        {/* Header */}
        {(title || description) && (
          <div className="border-b border-gray-100 px-5 py-4">
            {title && (
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            )}
            {description && (
              <p className="mt-1 text-sm text-gray-500">{description}</p>
            )}
          </div>
        )}

        {/* Body */}
        <div className={paddingStyles[padding]}>{children}</div>

        {/* Footer */}
        {footer && (
          <div className="border-t border-gray-100 bg-gray-50 px-5 py-3">
            {footer}
          </div>
        )}
      </div>
    );
  }
);

Card.displayName = "Card";
