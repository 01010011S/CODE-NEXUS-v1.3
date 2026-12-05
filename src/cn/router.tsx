// Small adapter so the imported CODE NEXUS pages keep their react-router-style calls on TanStack Router.
import type { ReactNode, MouseEventHandler } from "react";
import {
  Link as TLink,
  Navigate as TNavigate,
  useLocation,
  useNavigate as useTNavigate,
  useParams as useTParams,
} from "@tanstack/react-router";

type AppPath = "/";
const asPath = (to: string) => to as unknown as AppPath;

type LinkProps = {
  to: string;
  children?: ReactNode;
  className?: string | ((s: { isActive: boolean }) => string);
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  title?: string;
  "aria-label"?: string;
};

export function NavLink({ to, className, children, ...rest }: LinkProps) {
  const { pathname } = useLocation();
  const isActive = pathname === to || pathname.startsWith(`${to}/`);
  const cls = typeof className === "function" ? className({ isActive }) : className;
  return (
    <TLink to={asPath(to)} className={cls} {...rest}>
      {children}
    </TLink>
  );
}
export const Link = NavLink;

export function Navigate({ to, replace }: { to: string; replace?: boolean }) {
  return <TNavigate to={asPath(to)} replace={replace ?? false} />;
}

export function useNavigate() {
  const navigate = useTNavigate();
  return (to: string) => void navigate({ to: asPath(to) });
}

export function useParams(): { id?: string } {
  const params = useTParams({ strict: false }) as { id?: string };
  return params;
}
