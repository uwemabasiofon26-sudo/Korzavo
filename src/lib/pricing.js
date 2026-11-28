// Helpers for honest, data-driven price messaging (per-serving cost, stack savings).

// Price per serving for single products ("20 servings" -> 20). Stacks return null.
export function perServing(product) {
  if (!product || product.category === "stack" || !product.servings) return null;
  const n = parseInt(String(product.servings).replace(/[^0-9]/g, ""), 10);
  return n > 0 ? product.price / n : null;
}

// What the included products cost separately vs the stack price.
export function stackSaving(stack, all) {
  const separate = (stack.includes || []).reduce((sum, inc) => {
    const p = all.find((x) => x.id === inc.id);
    return sum + (p ? p.price * inc.quantity : 0);
  }, 0);
  const saving = separate - stack.price;
  return { separate, saving: saving >= 1 ? saving : 0 };
}

export function stacksContaining(productId, all) {
  return all.filter((p) => p.category === "stack" && (p.includes || []).some((inc) => inc.id === productId));
}

export function maxStackSaving(all) {
  return all.filter((p) => p.category === "stack").reduce((m, s) => Math.max(m, stackSaving(s, all).saving), 0);
}
