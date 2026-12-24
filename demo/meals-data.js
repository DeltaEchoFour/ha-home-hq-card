// Made-up meal plan in the exact shape Home Assistant's mealie.get_mealplan and mealie.get_recipe return.
(function (root) {
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const day = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return iso(d); };
  let id = 100;
  const rec = (rid, name, description, o) => Object.assign({ recipe_id: rid, user_id: 'u', group_id: 'g', name, slug: rid, description, categories: [], tags: [], tools: [], total_time: null, prep_time: null, perform_time: null, total_time_seconds: null, image: null, recipe_servings: null }, o);
  const plan = (n, entry_type, recipe, title, text) => ({ mealplan_id: ++id, user_id: 'u', group_id: 'g', entry_type, mealplan_date: day(n), title: title || null, description: text || null, recipe: recipe || null, household_id: 'h' });
  const chili = rec('r1', 'White Bean Chicken Chili', 'A **mild**, creamy chili that is ready in under an hour. <br>Good with [cornbread](https://example.com).', { total_time: '45 minutes', recipe_servings: 6.0, image: 'aB3d' });
  const salmon = rec('r2', 'Sheet-Pan Salmon with Lemon Potatoes', 'Everything roasts on one pan.', { total_time: 'PT1H10M', recipe_servings: 4.0 });
  const tacos = rec('r3', 'Taco Night', '', { total_time: '30 min' });
  const long = rec('r4', 'Slow Cooker Honey Garlic Pulled Pork Sandwiches with Crunchy Apple Slaw', 'Start it before noon.', { total_time_seconds: 28800, recipe_servings: 8 });
  const corn = rec('r5', 'Skillet Cornbread', 'Buttery.', {});
  const full = () => [plan(0, 'dinner', chili), plan(0, 'side', corn), plan(0, 'lunch', null, 'Turkey wraps'), plan(1, 'dinner', salmon), plan(2, 'dinner', tacos), plan(2, 'dessert', null, 'Churros', 'From the freezer'),
    plan(3, 'dinner', long), plan(4, 'dinner', null, 'Leftovers', 'Whatever is left of the pork'), plan(5, 'breakfast', null, 'Pancakes'), plan(6, 'dinner', null, '', 'Eat out: <b>Grandma’s</b> & cousins')];
  const recipes = { r1: Object.assign({}, chili, { ingredients: [
      { quantity: 2, note: '', title: 'Chili', display: '2 pounds chicken breasts' }, { note: '', title: null, display: '3 cans white beans, drained' }, { note: '', title: '', display: '1 yellow onion, diced' }, { note: '', display: '4 cups chicken broth' }, { note: '', display: '2 teaspoons ground cumin' }, { note: 'to taste, salt', display: '' }, { note: '', title: 'Topping', display: '½ cup sour cream' }, { note: '', display: '1 lime' }, { note: '', display: '' }],
      instructions: [{ instruction_id: 'a', title: '', text: 'Brown the onion in a large pot over **medium** heat for 5 minutes.' }, { instruction_id: 'b', title: '', text: 'Add the chicken, beans, broth and cumin. Bring to a boil, then simmer for 25 minutes.' }, { instruction_id: 'c', title: 'To finish', text: 'Shred the chicken with two forks and stir it back in.' }, { instruction_id: 'd', title: null, text: '' }, { instruction_id: 'e', title: null, text: 'Take it off the heat, stir in the sour cream and squeeze over the lime.' }] }),
    r5: Object.assign({}, corn, { ingredients: [], instructions: [] }) };
  function makeSim(plans, o) {
    o = Object.assign({ delay: 30, planError: null, recipeError: null }, o); const calls = [];
    return { calls, o, set plans(p) { plans = p; }, hass: { states: {}, callService: async (...a) => { calls.push(['WRITE', a]); }, callWS: m => new Promise((ok, no) => { calls.push([m.domain + '.' + m.service, m.service_data]);
      setTimeout(() => { if (m.service === 'get_mealplan') return o.planError ? no({ message: o.planError }) : ok({ response: { mealplan: JSON.parse(JSON.stringify(plans)) } });
        if (m.service === 'get_recipe') return recipes[m.service_data.recipe_id] && !o.recipeError ? ok({ response: { recipe: recipes[m.service_data.recipe_id] } }) : no({ message: o.recipeError || 'Recipe not found' }); no({ message: 'unexpected call' }); }, o.delay); }) } };
  }
  const api = { makeSim, full, plan, rec, day, iso }; if (typeof module !== 'undefined') module.exports = api; else root.Meals = api;
})(typeof window !== 'undefined' ? window : globalThis);
