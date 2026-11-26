let transactions=[];async function loadTransactions(){transactions=await api.transactions();return transactions;}function saveTransactions(){/* API writes happen in CRUD handlers. */}
