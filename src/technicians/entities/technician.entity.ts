import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Ticket } from '../../tickets/entities/ticket.entity';

/**
 * Technician Entity
 * Represents a support staff member.
 */
@Entity('technicians')
export class Technician {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column()
    name: string;

    @Column()
    specialty: string;

    @Column({ default: true })
    availability: boolean;

    // Relation: A Technician can work on many Tickets
    @OneToMany(() => Ticket, (ticket) => ticket.technician)
    tickets: Ticket[];
}
