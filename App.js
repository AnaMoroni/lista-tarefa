// App.js - ARQUIVO PRINCIPAL (substituir conteúdo existente)
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text } from 'react-native';
import SafeAreaViewComponent from './components/SafeAreaViewComponent';
import TextInputComponent from 'components/TextInputComponent';
import FlatListComponent from './components/FlatListComponent';
import ButtonComponent from './components/ButtonComponent';
import TouchableOpacityComponent from './components/TouchableOpacityComponent';
import ModalComponent from './components/ModalComponent';

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [novaTarefa, setNovaTarefa] = useState('');
  const [filtro, setFiltro] = useState('Todas');
  const [modalVisivel, setModalVisivel] = useState(false);
  const [tarefaEditando, setTarefaEditando] = useState(null);
  const [textoEditando, setTextoEditando] = useState('');

  const adicionarTarefa = () => {
    if (novaTarefa.trim()) {
      setTarefas([...tarefas, {
        id: Date.now().toString(),
        texto: novaTarefa,
        concluida: false
      }]);
      setNovaTarefa('');
    }
  };

  const toggleConcluida = (id) => {
    setTarefas(tarefas.map(tarefa =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    ));
  };

  const editarTarefa = () => {
    if (textoEditando.trim() && tarefaEditando) {
      setTarefas(tarefas.map(tarefa =>
        tarefa.id === tarefaEditando.id 
          ? { ...tarefa, texto: textoEditando }
          : tarefa
      ));
      setModalVisivel(false);
      setTarefaEditando(null);
      setTextoEditando('');
    }
  };

  const removerTarefa = (id) => {
    setTarefas(tarefas.filter(tarefa => tarefa.id !== id));
  };

  const abrirModalEdicao = (tarefa) => {
    setTarefaEditando(tarefa);
    setTextoEditando(tarefa.texto);
    setModalVisivel(true);
  };

  const tarefasFiltradas = tarefas.filter(tarefa => {
    if (filtro === 'Todas') return true;
    if (filtro === 'Pendentes') return !tarefa.concluida;
    if (filtro === 'Concluídas') return tarefa.concluida;
    return true;
  });

  return (
    <SafeAreaViewComponent>
      <View style={styles.container}>
        <View style={styles.header}>
          <TextInputComponent
            valor={novaTarefa}
            setValor={setNovaTarefa}
            placeholder="Digite uma nova tarefa"
            style={styles.input}
          />
          <ButtonComponent
            title="Adicionar"
            onPress={adicionarTarefa}
            style={styles.botaoAdicionar}
          />
        </View>

        <View style={styles.filtros}>
          <TouchableOpacityComponent
            title="Todas"
            onPress={() => setFiltro('Todas')}
            estilo={filtro === 'Todas' ? styles.filtroAtivo : styles.filtro}
          />
          <TouchableOpacityComponent
            title="Pendentes"
            onPress={() => setFiltro('Pendentes')}
            estilo={filtro === 'Pendentes' ? styles.filtroAtivo : styles.filtro}
          />
          <TouchableOpacityComponent
            title="Concluídas"
            onPress={() => setFiltro('Concluídas')}
            estilo={filtro === 'Concluídas' ? styles.filtroAtivo : styles.filtro}
          />
        </View>

        <FlatListComponent
          data={tarefasFiltradas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemTarefa}>
              <TouchableOpacityComponent
                onPress={() => toggleConcluida(item.id)}
                estilo={styles.checkbox}
              >
                <Text style={styles.checkboxText}>
                  {item.concluida ? '✓' : ''}
                </Text>
              </TouchableOpacityComponent>
              
              <Text style={[
                styles.textoTarefa,
                item.concluida && styles.textoConcluido
              ]}>
                {item.texto}
              </Text>
              
              <View style={styles.botoesAcao}>
                <TouchableOpacityComponent
                  title="✏️"
                  onPress={() => abrirModalEdicao(item)}
                  estilo={styles.botaoEditar}
                />
                <TouchableOpacityComponent
                  title="🗑️"
                  onPress={() => removerTarefa(item.id)}
                  estilo={styles.botaoExcluir}
                />
              </View>
            </View>
          )}
        />

        <ModalComponent
          visivel={modalVisivel}
          onFechar={() => setModalVisivel(false)}
          titulo="Editar Tarefa"
        >
          <TextInputComponent
            valor={textoEditando}
            setValor={setTextoEditando}
            placeholder="Editar tarefa"
          />
          <ButtonComponent
            title="Salvar"
            onPress={editarTarefa}
          />
        </ModalComponent>

        <StatusBar style="auto" />
      </View>
    </SafeAreaViewComponent>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  input: {
    flex: 1,
  },
  botaoAdicionar: {
    minWidth: 100,
  },
  filtros: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  filtro: {
    padding: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  filtroAtivo: {
    padding: 8,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  itemTarefa: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginVertical: 4,
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 4,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxText: {
    fontSize: 16,
    color: '#007AFF',
  },
  textoTarefa: {
    flex: 1,
    fontSize: 16,
  },
  textoConcluido: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  botoesAcao: {
    flexDirection: 'row',
    gap: 8,
  },
  botaoEditar: {
    padding: 8,
    backgroundColor: '#FFA500',
    borderRadius: 4,
  },
  botaoExcluir: {
    padding: 8,
    backgroundColor: '#FF3B30',
    borderRadius: 4,
  }
});