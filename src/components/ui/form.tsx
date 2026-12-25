"use client";

import {
  useEffect,
  useImperativeHandle,
  useRef,
  type ComponentProps,
} from "react";

/** What EarlySubmitScript and <Form> tell each other. */
type EarlyForm = HTMLFormElement & { isReady?: boolean; sentEarly?: boolean };

/**
 * A form that is safe to send before the page has finished loading: it waits, and is sent once React is there. Use it
 * for every form that visitors see without logging in, and for every password.
 */
export function Form({ ref, ...props }: ComponentProps<"form">) {
  const own = useRef<EarlyForm>(null);
  useImperativeHandle(ref, () => own.current!);

  useEffect(() => {
    const form = own.current;
    if (!form) return;
    form.isReady = true;
    if (!form.sentEarly) return;
    form.sentEarly = false;
    form.requestSubmit();
  }, []);

  // "post" is for browsers that run no scripts at all: what was typed stays out of the address there too.
  return <form ref={own} method="post" data-early-submit="" {...props} />;
}
