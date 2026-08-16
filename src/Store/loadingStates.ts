import { defineStore } from 'pinia';
import {computed, ref} from 'vue';
interface LoadingStates {
    list: boolean,
    task: boolean,
    saving: boolean,
    delete: boolean,
}
type StateList = "list" | "task" | "saving" | "delete";
export const loadingStates = defineStore("loadingStates", () => {
    const state = ref<LoadingStates>({
        list: false,
        task: false,
        saving: false,
        delete: false,
    });
    const getter = computed(() => {
        return state.value;
    })
    function changeState (key: StateList) {
          state.value[key] = true;
          return state.value[key];

    }
    return {
        state,getter,changeState
    };
})