import { useInView } from "./useInView";

export default function AnimatedElement({ children, className = "" }) {
  const [ref, isInView] = useInView();

  return (
    <div ref={ref} className={isInView ? className : ""}>
      {children}
    </div>
  );
}
