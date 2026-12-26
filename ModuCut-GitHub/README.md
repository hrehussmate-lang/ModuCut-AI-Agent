# ModuCut — a workshop planning agent

Can a student make six wall panels without buying another sheet? A list of workshop scraps cannot answer this without checking thickness, spacing, layout and competing uses for the same piece. ModuCut turns the available stock into a pick list and an illustrated cutting plan.

## Run locally

Open dist/index.html in a browser with local storage enabled, or run `python3 -m http.server 8080 --directory dist` and visit http://localhost:8080. No dependencies, network requests or API keys. Deploy dist as a static site. Run `node test.js` for the planner tests.

## Judge walkthrough

1. Reset sample. Six 100 × 150 mm plywood panels with a 3 mm gap use A01 and A02 at 92.9% yield.
2. Select Fewest sheets and run again. A03 alone covers six at 67.9%.
3. Restore Least unused area, run, then mark A01 missing. The agent persists the observation and automatically replans with A02 and A04.
4. Set quantity to 14 and run. Only 13 fit. Add a 105 × 155 mm plywood offcut under Inventory to complete the request.
5. Export the CSV before checkout. Coordinates in mm start at the upper left of each sheet. Checkout removes entire sheets from local availability and plans the next identical request.

## Architecture and decisions

dist/agent.js implements a deterministic, goal-based classical AI planner, without an LLM or learned model. It filters the observed stock, enumerates allowed orientations and uses dynamic programming to search combinations of sheets. A transition places as many remaining identical panels as possible on one unused sheet. A new layer per sheet prevents double counting. The agent maximizes coverage, then minimizes either total selected area or sheet count, breaking ties with the other cost. At fixed coverage, minimizing selected area minimizes unused area. Search has at most two transitions per stock item per coverage state, with extra storage and copying for the selected paths.

dist/ui.js connects the planner to browser storage, SVG layout rendering, CSV export and printing. Missing-stock reports and additions trigger replanning. Checkout requires human approval and is disabled for partial results. The displayed step count includes rejected state/orientation checks.

## Scope

Sample inventory is illustrative. State is local to one browser origin, without multi-user locking. One orientation per sheet, rectangular grids, identical panels and no edge margin. Mixed orientations may fit more. Area used is panel area divided by selected stock area, not verified waste savings. Check tool clearances, grain and defects manually. CSV is a planning aid, not machine control. A workshop pilot would measure confirmed reuse and logging time before investing in shared inventory.
