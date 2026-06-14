<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Interaction;
use Illuminate\Http\Request;

class InteractionController extends Controller
{
    public function index()
    {
        return response()->json(Interaction::with(['user', 'event'])->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'event_id' => 'required|exists:events,id',
            'type' => 'required|string'
        ]);

        $validated['user_id'] = auth('api')->id();

        $interaction = Interaction::create($validated);

        return response()->json([
            'message' => 'Interaction created successfully',
            'data' => $interaction
        ]);
    }

    public function show($id)
    {
        $interaction = Interaction::find($id);

        if (!$interaction) {
            return response()->json(['message' => 'Interaction not found'], 404);
        }

        return response()->json($interaction->load(['user', 'event']));
    }

    public function update(Request $request, $id)
    {
        $interaction = Interaction::find($id);

        if (!$interaction) {
            return response()->json(['message' => 'Interaction not found'], 404);
        }

        $validated = $request->validate([
            'type' => 'sometimes|required|string'
        ]);

        $interaction->update($validated);

        return response()->json([
            'message' => 'Interaction updated successfully',
            'data' => $interaction->load(['user', 'event'])
        ]);
    }

    public function destroy($id)
    {
        $interaction = Interaction::find($id);

        if (!$interaction) {
            return response()->json(['message' => 'Interaction not found'], 404);
        }

        $interaction->delete();

        return response()->json(['message' => 'Interaction deleted']);
    }
}
