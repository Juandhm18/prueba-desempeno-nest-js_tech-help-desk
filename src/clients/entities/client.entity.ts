import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Ticket } from '../../tickets/entities/ticket.entity';

/**
 * Client Entity
 * Represents a company or individual requesting support.
 */
@Entity('clients')
export class Client {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column()
    name: string;

    @Column()
    company: string;

    @Column()
    contactEmail: string;

    // Relation: A Client can request many Tickets
    @OneToMany(() => Ticket, (ticket) => ticket.client)
    tickets: Ticket[];
}
