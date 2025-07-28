// // src/types/navTypes.ts
// export interface NavItemProps {
//   href: string;
//   text: string;
//   isMobile?: boolean;
// }


// types/navTypes.ts
export type NavItemProps = {
  href: string;
  text: string;
  isMobile?: boolean;
};

export type MobileLink = {
  text: string;
  href: string;
};

export type AnimationVariant = {
  hidden: Record<string, unknown>;
  visible: Record<string, unknown> | ((i: number) => Record<string, unknown>);
  exit?: Record<string, unknown>;
  hover?: Record<string, unknown>;
  tap?: Record<string, unknown>;
};

export type LinkContainerVariants = AnimationVariant & {
  visible: {
    opacity: number;
    transition: {
      staggerChildren: number;
      delayChildren?: number;
    };
  };
  exit: {
    opacity: number;
    transition: {
      staggerChildren: number;
      staggerDirection: number;
    };
  };
};

export type LinkVariants = AnimationVariant & {
  visible: (i: number) => Record<string, unknown>;
};