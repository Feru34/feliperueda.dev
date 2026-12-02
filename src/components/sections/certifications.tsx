import Image from "next/image";
import { certifications } from "@/content/profile";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ArrowRightIcon } from "@/components/ui/icons";

type CertificationsProps = {
  dict: Dictionary["certifications"];
};

export function Certifications({ dict }: CertificationsProps) {
  return (
    <Section id="certifications" title={dict.title} subtitle={dict.subtitle}>
      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map(({ key, image, verifyUrl, credentialId, linkedinPost }, index) => {
          const item = dict.items[key];
          const links = [
            { label: dict.viewCertificate, href: image.src },
            { label: dict.verify, href: verifyUrl },
            ...(linkedinPost ? [{ label: dict.linkedinPost, href: linkedinPost }] : []),
          ];
          return (
            <Reveal key={key} delay={index * 100} className="h-full">
              <article className="card-shine ease-spring group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/50 transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-300/70 hover:shadow-xl hover:shadow-sky-500/10 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-sky-700/70">
                <a
                  href={image.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                  aria-label={`${dict.viewCertificate}: ${item.name}`}
                >
                  <Image
                    src={image.src}
                    alt={item.name}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs text-sky-600 dark:text-sky-400">{item.issuer}</span>
                  <h3 className="font-display mt-2 text-lg font-semibold text-zinc-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{item.date}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                  {credentialId && (
                    <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                      {dict.credentialId}:{" "}
                      <code className="font-mono break-all text-zinc-700 dark:text-zinc-300">{credentialId}</code>
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                    {links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1 text-sm font-medium text-sky-600 hover:underline dark:text-sky-400"
                      >
                        {link.label}
                        <ArrowRightIcon
                          width={14}
                          height={14}
                          className="transition-transform group-hover/link:translate-x-0.5"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
