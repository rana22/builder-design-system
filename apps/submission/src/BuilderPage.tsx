// apps/submission/src/pages/BuilderPage.tsx
import * as React from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { builder, Builder, BuilderComponent } from '@builder.io/react';
import type { BuilderContent } from '@builder.io/sdk';

import './builder-register'; // no .js extension in TS

builder.init(import.meta.env.VITE_BUILDER_API_KEY);

type BuilderPageProps = {
  model?: string; // e.g., 'page', 'section', or a custom model
};

export default function BuilderPage({ model = 'page' }: BuilderPageProps) {
  const { pathname } = useLocation();
  const params = useParams<Record<string, string | undefined>>();
  const [content, setContent] = React.useState<BuilderContent | null>(null);

  React.useEffect(() => {
    let cancelled = false;

    // Build user attributes that you target in Builder (URL, route params, etc.)
    const userAttributes = { urlPath: pathname, ...params };

    builder
      .get(model, { userAttributes })
      .toPromise()
      .then((res) => {
        if (!cancelled) setContent(res || null);
      })
      .catch((err) => {
        if (!cancelled) {
          console.error('[Builder] load error:', err);
          setContent(null);
        }
      });

    return () => {
      cancelled = true;
    };
    // stringify params to update on route param changes
  }, [model, pathname, JSON.stringify(params)]);

  if (!content && !Builder.isEditing && !Builder.isPreviewing) {
    return (
      <div style={{ padding: 16 }}>
        App running — no Builder content for <code>{pathname}</code> yet.
      </div>
    );
  }

  return <BuilderComponent model={model} content={content} />;
};
