import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = (props: ToasterProps) => (
  <Sonner
    position="bottom-center"
    className="toaster group"
    toastOptions={{
      classNames: {
        toast:
          "group toast font-sans group-[.toaster]:rounded-xl group-[.toaster]:bg-foreground group-[.toaster]:text-background group-[.toaster]:border-none",
        description: "group-[.toast]:text-background/70",
        actionButton: "group-[.toast]:bg-background group-[.toast]:text-foreground",
      },
    }}
    {...props}
  />
);

export { Toaster, toast };
