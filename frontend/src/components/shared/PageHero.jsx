import { motion } from "framer-motion";

function PageHero({ badge, title, description, actions, aside }) {
  return (
    <section className="section-wrap">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="surface-card overflow-hidden px-6 py-8 sm:px-8 sm:py-10"
        >
          <span className="eyebrow">{badge}</span>
          <h1 className="title-xl mt-5 max-w-3xl">{title}</h1>
          <p className="copy-muted mt-4 max-w-2xl">{description}</p>
          {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
        </motion.div>

        {aside ? (
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: "easeOut" }}
            className="surface-card px-6 py-8"
          >
            {aside}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}

export default PageHero;
