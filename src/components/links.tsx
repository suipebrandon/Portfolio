import Link from "next/link";
import type { ReactNode } from "react";
import { social, type SocialName } from "@/data/site";
import { BrandIcon, Icon } from "./icons";

type IconName = Parameters<typeof Icon>[0]["name"];

const newTab = { target: "_blank", rel: "noopener" } as const;

/** A link that opens other websites in a new tab and moves inside the site normally. */
export function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} {...(href.startsWith("http") ? newTab : {})}>
      {children}
    </a>
  );
}

export function ButtonLink({
  href,
  look = "",
  icon,
  children,
}: {
  href: string;
  look?: "" | "secondary" | "dark" | "dark-outline";
  icon?: IconName;
  children: ReactNode;
}) {
  return (
    <SmartLink href={href} className={look ? `btn btn-${look}` : "btn"}>
      {children}
      {icon && <Icon name={icon} />}
    </SmartLink>
  );
}

export function DownloadLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} download>
      {children}
      <Icon name="download" />
    </a>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className="link">
      {children}
      <Icon name="external" />
    </SmartLink>
  );
}

export function SocialLink({ name }: { name: SocialName }) {
  return (
    <SmartLink href={social[name].href} className="link">
      <BrandIcon name={name} />
      {name}
    </SmartLink>
  );
}
