/*
  Skin Disease Identification Expert System (AI201 Group Project)
  --------------------------------------------------------------------------
  Knowledge representation: categories, symptoms, rules, and treatment advice.
  Inference: pure Prolog backward chaining (no custom search algorithms).

  How to load (SWI-Prolog):
    ?- [skin_disease].

  Query examples (after asserting observed/1 facts):
    ?- assertz(observed(itching)), assertz(observed(fever)),
       assertz(observed(blisters)), assertz(observed(redness)),
       diagnose_and_treat(Disease, Treatment).

  Optional interactive session (terminal only):
    ?- start.
*/

:- dynamic(observed/1).

% =============================================================================
% 1. Ontology: diseases, categories 
% =============================================================================

disease(chickenpox).
disease(eczema).
disease(contact_dermatitis).
disease(measles).
disease(ringworm).

category(chickenpox, viral).
category(measles, viral).
category(eczema, allergic_inflammatory).
category(contact_dermatitis, allergic_inflammatory).
category(ringworm, fungal).

contagious(chickenpox).
contagious(measles).
contagious(ringworm).

% =============================================================================
% 2. Symptom catalog (reference: typical feature association per disease)
%    has_symptom(Disease, Symptom).
% =============================================================================

% Chickenpox (varicella)
has_symptom(chickenpox, itching).
has_symptom(chickenpox, fever).
has_symptom(chickenpox, blisters).
has_symptom(chickenpox, redness).
has_symptom(chickenpox, malaise).

% Eczema (atopic dermatitis)
has_symptom(eczema, itching).
has_symptom(eczema, dry_skin).
has_symptom(eczema, scaly_patches).
has_symptom(eczema, redness).
has_symptom(eczema, pain).

% Contact dermatitis
has_symptom(contact_dermatitis, itching).
has_symptom(contact_dermatitis, localized_rash).
has_symptom(contact_dermatitis, burning_sensation).
has_symptom(contact_dermatitis, redness).
has_symptom(contact_dermatitis, pain).

% Measles
has_symptom(measles, fever).
has_symptom(measles, flat_red_spots).
has_symptom(measles, cough).
has_symptom(measles, runny_nose).
has_symptom(measles, redness).

% Ringworm (tinea)
has_symptom(ringworm, itching).
has_symptom(ringworm, ring_shaped_rash).
has_symptom(ringworm, redness).
has_symptom(ringworm, scaly_patches).
has_symptom(ringworm, pain).

% =============================================================================
% 3. Treatment recommendations (informational; not a substitute for care)
% =============================================================================

treatment(chickenpox,
'Apply calamine lotion or colloidal oatmeal baths for itch; use oral antihistamines if advised; use paracetamol for fever (do not give aspirin to children); keep nails short; stay home until lesions crust; seek urgent care for high fever, breathing difficulty, confusion, or signs of skin infection.').

treatment(eczema,
'Use thick fragrance-free emollients daily; short lukewarm showers; mild soap; topical corticosteroids as directed by a clinician; avoid known triggers; cotton clothing; seek care if widespread weeping, pus, or fever.').

treatment(contact_dermatitis,
'Stop exposure to the suspected irritant/allergen; wash skin with mild soap and water; cool compresses; OTC hydrocortisone on small areas if appropriate; oral antihistamines for itch; seek care if face/genitals involved, blistering, or infection signs.').

treatment(measles,
'Rest, fluids, fever control with paracetamol/ibuprofen as appropriate; isolate and contact public health/clinician; vitamin A may be indicated in some cases per medical advice; seek urgent care for breathing difficulty, dehydration, confusion, or severe ear pain.').

treatment(ringworm,
'Apply OTC topical antifungals (e.g., terbinafine or clotrimazole) to the area and a small margin for 2-4 weeks; keep skin dry; do not share towels; seek care if scalp/face involvement, widespread infection, or no improvement after 2 weeks.').

% =============================================================================
% 4. Diagnosis rules (conjunction of observed features; order: viral with fever
%    patterns first, then non-febrile patterns; \+ observed(fever) separates
%    groups for clearer proof search in reports)
% =============================================================================

diagnose(chickenpox) :-
    observed(itching),
    observed(fever),
    observed(blisters),
    observed(redness).

diagnose(measles) :-
    observed(fever),
    observed(flat_red_spots),
    observed(cough),
    observed(runny_nose).

diagnose(eczema) :-
    observed(itching),
    observed(dry_skin),
    observed(scaly_patches),
    observed(redness),
    \+ observed(fever).

diagnose(contact_dermatitis) :-
    observed(itching),
    observed(localized_rash),
    observed(burning_sensation),
    observed(redness),
    \+ observed(fever).

diagnose(ringworm) :-
    observed(itching),
    observed(ring_shaped_rash),
    observed(redness),
    \+ observed(fever).

diagnose_and_treat(Disease, Treatment) :-
    diagnose(Disease),
    treatment(Disease, Treatment).

% =============================================================================
% 5. Interactive mode (SWI-Prolog terminal): answer y. or n. (with period)
% =============================================================================

symptom_prompt(itching, 'Itching').
symptom_prompt(fever, 'Fever').
symptom_prompt(blisters, 'Fluid-filled blisters').
symptom_prompt(flat_red_spots, 'Flat red spots (maculopapular rash)').
symptom_prompt(cough, 'Cough').
symptom_prompt(runny_nose, 'Runny nose').
symptom_prompt(dry_skin, 'Dry skin').
symptom_prompt(scaly_patches, 'Scaly patches').
symptom_prompt(localized_rash, 'Rash limited to one area (localized)').
symptom_prompt(burning_sensation, 'Burning sensation').
symptom_prompt(ring_shaped_rash, 'Ring-shaped or circular patch').
symptom_prompt(redness, 'Redness or erythema').
symptom_prompt(pain, 'Pain or tenderness').

symptom_list(L) :-
    L = [ itching, fever, blisters, flat_red_spots, cough, runny_nose,
          dry_skin, scaly_patches, localized_rash, burning_sensation,
          ring_shaped_rash, redness, pain ].

ask_list([]).
ask_list([S|Rest]) :-
    ask_one(S),
    ask_list(Rest).

ask_one(Sym) :-
    ( symptom_prompt(Sym, Label) -> true ; Label = Sym ),
    format('~w? (y./n.): ', [Label]),
    read(Answer),
    ( Answer = y -> assertz(observed(Sym)) ; true ).

start :-
    retractall(observed(_)),
    nl,
    write('=== Skin Disease Identification Expert System ==='), nl,
    write('Answer each question with y. (yes) or n. (no), then Enter.'), nl, nl,
    symptom_list(L),
    ask_list(L),
    nl,
    ( diagnose_and_treat(D, T)
    ->  format('Diagnosis: ~w~n', [D]),
        format('Treatment: ~w~n', [T])
    ;   write('No matching diagnosis from the current rules.'), nl,
        write('Please consult a qualified clinician for skin concerns.'), nl
    ).
