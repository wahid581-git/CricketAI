import { motion } from "framer-motion";

export default function Button({
  children,
  className="",
  ...props
}) {
  return (

<motion.button

whileHover={{
scale:1.03,
}}

whileTap={{
scale:.97,
}}

className={`
rounded-xl

px-5

py-3

font-semibold

bg-gradient-to-r

from-blue-600

to-cyan-500

text-white

shadow-lg

hover:shadow-cyan-500/30

transition

${className}

`}

{...props}

>

{children}

</motion.button>

  );
}
