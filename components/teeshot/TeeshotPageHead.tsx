type Props = {
  inlineStyles: string[];
  stylesheetHrefs: string[];
};

export function TeeshotPageHead({ inlineStyles, stylesheetHrefs }: Props) {
  return (
    <>
      {inlineStyles.map((css, i) => (
        <style key={`inline-${i}`} dangerouslySetInnerHTML={{ __html: css }} />
      ))}
      {stylesheetHrefs.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
    </>
  );
}