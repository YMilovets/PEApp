import * as idb from 'idb';
import { EXECUTE_EXERCISE_STORE } from '../Shared';
import { ExerciseItem } from '../Types';

// Открытие сеанса БД PEApp
async function initIndexedDB() {
  return idb.openDB('PEApp', 6, {
    upgrade: (database) => {
      // Создание объектного хранилища executedTasks при его отсутствии в БД
      if (!database.objectStoreNames.contains('executedTasks')) {
        const currentDB = database.createObjectStore('executedTasks', {
          autoIncrement: true,
          keyPath: 'exerciseId',
        });
        // Привязка к уникальному полю id из добавляемого объекта
        currentDB.createIndex('id', 'id', { unique: true });
      }
    },
  });
}

// Получение exerciseId существующей записи по уникальному полю id
async function getExistExecuteExerciseIndex(existId: number | string) {
  const executeExercisesDB = await initIndexedDB();
  const isExistExerciseTx = executeExercisesDB.transaction(
    EXECUTE_EXERCISE_STORE,
    'readonly',
  );
  const store = isExistExerciseTx.objectStore(EXECUTE_EXERCISE_STORE);
  // Получаем значение по текущему уникальному полю id
  const exerciseIndex = store.index('id');
  const result = await exerciseIndex.getAll(existId);
  const { exerciseId } = { ...result[0] };

  return exerciseId;
}

// Добавление записи выбранного упражнения в БД
async function addExecuteExercise(newExecuteExercise: ExerciseItem) {
  const executeExercisesDB = await initIndexedDB();
  const addExerciseTx = executeExercisesDB.transaction(
    EXECUTE_EXERCISE_STORE,
    'readwrite',
  );
  const store = addExerciseTx.objectStore(EXECUTE_EXERCISE_STORE);

  store.add(newExecuteExercise);
  // Возвращаем метку успешного выполнения добавления упражнения
  return addExerciseTx.done;
}

// Удаление записи по id выбранного упражнения в БД
async function removeExecuteExercise(existId: number | string) {
  const executeExercisesDB = await initIndexedDB();
  const removeExerciseTx = executeExercisesDB.transaction(
    EXECUTE_EXERCISE_STORE,
    'readwrite',
  );
  const store = removeExerciseTx.objectStore(EXECUTE_EXERCISE_STORE);

  store.delete(existId);
  // Возвращаем метку успешного выполнения удаления упражнения
  return removeExerciseTx.done;
}

// Обработка состояния выбранного упражнения при переключении списка
export async function setExecuteExercise(newExecuteExercise: ExerciseItem) {
  const exerciseId = await getExistExecuteExerciseIndex(newExecuteExercise.id);
  if (!exerciseId) return addExecuteExercise(newExecuteExercise);
  return removeExecuteExercise(exerciseId);
}

// Обработка отображения выбранных упражнений
export async function fetchExecuteExercise() {
  const executeExercisesDB = await initIndexedDB();

  const exerciseTx = executeExercisesDB.transaction(
    EXECUTE_EXERCISE_STORE,
    'readonly',
  );
  const store = exerciseTx.objectStore(EXECUTE_EXERCISE_STORE);

  return store.getAll();
}
