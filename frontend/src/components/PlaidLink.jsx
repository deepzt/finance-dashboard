import { useCallback, useEffect, useState } from "react";
import { usePlaidLink } from "react-plaid-link";
import { getLinkToken, exchangeToken } from "../services/api";

export default function PlaidLinkButton({ onSuccess }) {
  const [linkToken, setLinkToken] = useState(null);

  useEffect(() => {
    getLinkToken().then((res) => setLinkToken(res.data.link_token));
  }, []);

  const onPlaidSuccess = useCallback(
    async (public_token) => {
      await exchangeToken(public_token);
      onSuccess();
    },
    [onSuccess]
  );

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess: onPlaidSuccess,
  });

  return (
    <button
      onClick={() => open()}
      disabled={!ready}
      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg disabled:opacity-50 transition"
    >
      Connect Bank Account
    </button>
  );
}
