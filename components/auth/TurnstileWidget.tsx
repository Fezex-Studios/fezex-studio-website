"use client";

import * as React from "react";

type TurnstileRenderOptions = {
    sitekey: string;
    action: string;
    callback: (token: string) => void;
    "error-callback": () => void;
    "expired-callback": () => void;
};

declare global {
    interface Window {
        turnstile?: {
            render: (
                container: HTMLElement,
                options: TurnstileRenderOptions
            ) => string;
            reset: (widgetId: string) => void;
            remove: (widgetId: string) => void;
        };
    }
}

export type TurnstileWidgetHandle = {
    reset: () => void;
};

type Props = {
    action: "login" | "signup" | "reset";
    onToken: (token: string) => void;
};

export const TurnstileWidget = React.forwardRef<TurnstileWidgetHandle, Props>(
    function TurnstileWidget({ action, onToken }, forwardedRef) {
        const containerRef = React.useRef<HTMLDivElement>(null);
        const widgetIdRef = React.useRef<string | null>(null);
        const onTokenRef = React.useRef(onToken);
        const [error, setError] = React.useState(false);

        React.useEffect(() => {
            onTokenRef.current = onToken;
        }, [onToken]);

        React.useImperativeHandle(forwardedRef, () => ({
            reset() {
                onTokenRef.current("");
                if (widgetIdRef.current && window.turnstile) {
                    window.turnstile.reset(widgetIdRef.current);
                }
            },
        }), []);

        React.useEffect(() => {
            let cancelled = false;
            const script = document.querySelector<HTMLScriptElement>(
                'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
            );
            const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

            if (!sitekey) {
                setError(true);
                return;
            }

            const renderWidget = () => {
                if (cancelled || !containerRef.current || !window.turnstile) {
                    return;
                }

                widgetIdRef.current = window.turnstile.render(
                    containerRef.current,
                    {
                        sitekey,
                        action,
                        callback: (token) => onTokenRef.current(token),
                        "error-callback": () => {
                            onTokenRef.current("");
                            setError(true);
                        },
                        "expired-callback": () => onTokenRef.current(""),
                    }
                );
            };

            const handleScriptError = () => setError(true);

            if (window.turnstile) {
                renderWidget();
            } else if (script) {
                script.addEventListener("load", renderWidget);
                script.addEventListener("error", handleScriptError, { once: true });
            } else {
                setError(true);
            }

            return () => {
                cancelled = true;
                script?.removeEventListener("load", renderWidget);
                script?.removeEventListener("error", handleScriptError);
                if (widgetIdRef.current && window.turnstile) {
                    window.turnstile.remove(widgetIdRef.current);
                }
                widgetIdRef.current = null;
                onTokenRef.current("");
            };
        }, [action]);

        return (
            <div>
                <div ref={containerRef} />
                {error && (
                    <p className="mt-2 text-sm text-destructive" role="alert">
                        Security verification could not load. Refresh the page and try again.
                    </p>
                )}
            </div>
        );
    }
);
